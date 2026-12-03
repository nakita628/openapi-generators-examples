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

export function getHealthKey() {
  return ['health'] as const
}

export function getLinesKey() {
  return ['lines'] as const
}

export function getNewKey() {
  return ['new'] as const
}

export function getApiApikeysQueryKey() {
  return ['api', '/api/apikeys'] as const
}

export function getApiApikeysQueryOptions(options?: Parameters<typeof client.api.apikeys.get>[0]) {
  return {
    queryKey: getApiApikeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.apikeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiApikeys<
  TData = Extract<Awaited<ReturnType<typeof client.api.apikeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apikeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.apikeys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.apikeys.get>>, { error: null }>['data'],
          ReturnType<typeof getApiApikeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.apikeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiApikeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.apikeys.get({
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

export function getApiAuthsQueryKey() {
  return ['api', '/api/auths'] as const
}

export function getApiAuthsQueryOptions(options?: Parameters<typeof client.api.auths.get>[0]) {
  return {
    queryKey: getApiAuthsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.auths.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAuths<
  TData = Extract<Awaited<ReturnType<typeof client.api.auths.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auths.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.auths.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.auths.get>>, { error: null }>['data'],
          ReturnType<typeof getApiAuthsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auths.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAuthsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.auths.get({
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

export function getPostApiAuthsMutationKey() {
  return ['api', '/api/auths', 'POST'] as const
}

export function getPostApiAuthsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auths.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.auths.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.auths.post>[0]
      options?: Parameters<typeof client.api.auths.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auths.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuths<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auths.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.auths.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.auths.post>[0]
            options?: Parameters<typeof client.api.auths.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAuthsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.auths>[0]>,
) {
  return ['api', '/api/auths/{id}', toValue(params)] as const
}

export function getApiAuthsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.auths>[0]>,
  options?: Parameters<ReturnType<typeof client.api.auths>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAuthsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .auths(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAuthsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.auths>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAuthsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.auths>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAuthsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .auths(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiAuthsIdMutationKey() {
  return ['api', '/api/auths/{id}', 'PUT'] as const
}

export function getPutApiAuthsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.auths>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.auths>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.auths>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.auths>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.auths>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAuthsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auths(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiAuthsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.auths>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.auths>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.auths>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.auths>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.auths>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiAuthsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiAuthsIdMutationKey() {
  return ['api', '/api/auths/{id}', 'DELETE'] as const
}

export function getDeleteApiAuthsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auths>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.auths>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.auths>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.auths>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.auths>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAuthsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auths(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAuthsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auths>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.auths>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.auths>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.auths>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.auths>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAuthsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiAuthsIdMutationKey() {
  return ['api', '/api/auths/{id}', 'PATCH'] as const
}

export function getPatchApiAuthsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auths>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.auths>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.auths>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.auths>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.auths>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAuthsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auths(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiAuthsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auths>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.auths>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.auths>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.auths>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.auths>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiAuthsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCertificatesQueryKey() {
  return ['api', '/api/certificates'] as const
}

export function getApiCertificatesQueryOptions(
  options?: Parameters<typeof client.api.certificates.get>[0],
) {
  return {
    queryKey: getApiCertificatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.certificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCertificates<
  TData = Extract<Awaited<ReturnType<typeof client.api.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.certificates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.certificates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.certificates.get>>, { error: null }>['data'],
          ReturnType<typeof getApiCertificatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCertificatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.certificates.get({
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

export function getPostApiCertificatesMutationKey() {
  return ['api', '/api/certificates', 'POST'] as const
}

export function getPostApiCertificatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.certificates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.certificates.post>[0]
      options?: Parameters<typeof client.api.certificates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.certificates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.certificates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.certificates.post>[0]
            options?: Parameters<typeof client.api.certificates.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCertificatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCertificatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.certificates>[0]>,
) {
  return ['api', '/api/certificates/{id}', toValue(params)] as const
}

export function getApiCertificatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.certificates>[0]>,
  options?: Parameters<ReturnType<typeof client.api.certificates>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCertificatesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .certificates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCertificatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.certificates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCertificatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.certificates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCertificatesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .certificates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiCertificatesIdMutationKey() {
  return ['api', '/api/certificates/{id}', 'PUT'] as const
}

export function getPutApiCertificatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.certificates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.certificates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.certificates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.certificates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCertificatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.certificates(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.certificates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.certificates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.certificates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.certificates>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCertificatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiCertificatesIdMutationKey() {
  return ['api', '/api/certificates/{id}', 'DELETE'] as const
}

export function getDeleteApiCertificatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.certificates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.certificates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.certificates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.certificates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCertificatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.certificates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.certificates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.certificates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.certificates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.certificates>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCertificatesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiCertificatesIdMutationKey() {
  return ['api', '/api/certificates/{id}', 'PATCH'] as const
}

export function getPatchApiCertificatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.certificates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.certificates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.certificates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.certificates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCertificatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.certificates(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiCertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.certificates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.certificates>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.certificates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.certificates>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiCertificatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiClientValidatorsQueryKey() {
  return ['api', '/api/client-validators'] as const
}

export function getApiClientValidatorsQueryOptions(
  options?: Parameters<(typeof client.api)['client-validators']['get']>[0],
) {
  return {
    queryKey: getApiClientValidatorsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['client-validators'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiClientValidators<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClientValidatorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['client-validators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiClientValidatorsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['client-validators'].get({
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

export function getPostApiClientValidatorsMutationKey() {
  return ['api', '/api/client-validators', 'POST'] as const
}

export function getPostApiClientValidatorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['client-validators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['client-validators']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['client-validators']['post']>[0]
      options?: Parameters<(typeof client.api)['client-validators']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClientValidatorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['client-validators'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiClientValidators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['client-validators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['client-validators']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['client-validators']['post']>[0]
            options?: Parameters<(typeof client.api)['client-validators']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiClientValidatorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiClientValidatorsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['client-validators']>[0]>,
) {
  return ['api', '/api/client-validators/{id}', toValue(params)] as const
}

export function getApiClientValidatorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['client-validators']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClientValidatorsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['client-validators'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiClientValidatorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['client-validators']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClientValidatorsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiClientValidatorsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['client-validators'](toValue(params)).get({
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

export function getPutApiClientValidatorsIdMutationKey() {
  return ['api', '/api/client-validators/{id}', 'PUT'] as const
}

export function getPutApiClientValidatorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['client-validators']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['client-validators']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiClientValidatorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['client-validators'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiClientValidatorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['client-validators']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['client-validators']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiClientValidatorsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiClientValidatorsIdMutationKey() {
  return ['api', '/api/client-validators/{id}', 'DELETE'] as const
}

export function getDeleteApiClientValidatorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['client-validators']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['client-validators']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiClientValidatorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['client-validators'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiClientValidatorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['client-validators']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['client-validators']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiClientValidatorsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiClientValidatorsIdMutationKey() {
  return ['api', '/api/client-validators/{id}', 'PATCH'] as const
}

export function getPatchApiClientValidatorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['client-validators']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['client-validators']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiClientValidatorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['client-validators'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiClientValidatorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['client-validators']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['client-validators']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiClientValidatorsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiDataExporterConfigsQueryKey() {
  return ['api', '/api/data-exporter-configs'] as const
}

export function getApiDataExporterConfigsQueryOptions(
  options?: Parameters<(typeof client.api)['data-exporter-configs']['get']>[0],
) {
  return {
    queryKey: getApiDataExporterConfigsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['data-exporter-configs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataExporterConfigs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataExporterConfigsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['data-exporter-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDataExporterConfigsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['data-exporter-configs'].get({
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

export function getPostApiDataExporterConfigsMutationKey() {
  return ['api', '/api/data-exporter-configs', 'POST'] as const
}

export function getPostApiDataExporterConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['data-exporter-configs']['post']>[0]
      options?: Parameters<(typeof client.api)['data-exporter-configs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDataExporterConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['data-exporter-configs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataExporterConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['data-exporter-configs']['post']>[0]
            options?: Parameters<(typeof client.api)['data-exporter-configs']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiDataExporterConfigsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiDataExporterConfigsBulkMutationKey() {
  return ['api', '/api/data-exporter-configs/_bulk', 'PUT'] as const
}

export function getPutApiDataExporterConfigsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['put']>[0]
      options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataExporterConfigsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['data-exporter-configs']._bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataExporterConfigsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['put']>[0]
            options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiDataExporterConfigsBulkMutationOptions<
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

export function getPostApiDataExporterConfigsBulkMutationKey() {
  return ['api', '/api/data-exporter-configs/_bulk', 'POST'] as const
}

export function getPostApiDataExporterConfigsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['post']>[0]
      options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDataExporterConfigsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['data-exporter-configs']._bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataExporterConfigsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['post']>[0]
            options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiDataExporterConfigsBulkMutationOptions<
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

export function getDeleteApiDataExporterConfigsBulkMutationKey() {
  return ['api', '/api/data-exporter-configs/_bulk', 'DELETE'] as const
}

export function getDeleteApiDataExporterConfigsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>[0]
      options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataExporterConfigsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['data-exporter-configs']._bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataExporterConfigsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>[0]
            options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiDataExporterConfigsBulkMutationOptions<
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

export function getPatchApiDataExporterConfigsBulkMutationKey() {
  return ['api', '/api/data-exporter-configs/_bulk', 'PATCH'] as const
}

export function getPatchApiDataExporterConfigsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>[0]
      options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiDataExporterConfigsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['data-exporter-configs']._bulk.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiDataExporterConfigsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>[0]
            options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiDataExporterConfigsBulkMutationOptions<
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

export function getApiDataExporterConfigsTemplateQueryKey(
  options?: Parameters<(typeof client.api)['data-exporter-configs']['_template']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/data-exporter-configs/_template', keyArgs] as const
}

export function getApiDataExporterConfigsTemplateQueryOptions(
  options?: Parameters<(typeof client.api)['data-exporter-configs']['_template']['get']>[0],
) {
  return {
    queryKey: getApiDataExporterConfigsTemplateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['data-exporter-configs']._template.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataExporterConfigsTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataExporterConfigsTemplateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['data-exporter-configs']['_template']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDataExporterConfigsTemplateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['data-exporter-configs']._template.get({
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

export function getApiDataExporterConfigsDataExporterConfigIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['data-exporter-configs']>[0]>,
) {
  return ['api', '/api/data-exporter-configs/{dataExporterConfigId}', toValue(params)] as const
}

export function getApiDataExporterConfigsDataExporterConfigIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['data-exporter-configs']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDataExporterConfigsDataExporterConfigIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['data-exporter-configs'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataExporterConfigsDataExporterConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['data-exporter-configs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataExporterConfigsDataExporterConfigIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDataExporterConfigsDataExporterConfigIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['data-exporter-configs'](toValue(params)).get({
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

export function getPutApiDataExporterConfigsDataExporterConfigIdMutationKey() {
  return ['api', '/api/data-exporter-configs/{dataExporterConfigId}', 'PUT'] as const
}

export function getPutApiDataExporterConfigsDataExporterConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['data-exporter-configs']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataExporterConfigsDataExporterConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['data-exporter-configs'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataExporterConfigsDataExporterConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['data-exporter-configs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiDataExporterConfigsDataExporterConfigIdMutationOptions<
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

export function getDeleteApiDataExporterConfigsDataExporterConfigIdMutationKey() {
  return ['api', '/api/data-exporter-configs/{dataExporterConfigId}', 'DELETE'] as const
}

export function getDeleteApiDataExporterConfigsDataExporterConfigIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['data-exporter-configs']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataExporterConfigsDataExporterConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['data-exporter-configs'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataExporterConfigsDataExporterConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['data-exporter-configs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['data-exporter-configs']>['delete']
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
  const mutationDefaults = getDeleteApiDataExporterConfigsDataExporterConfigIdMutationOptions<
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

export function getPatchApiDataExporterConfigsDataExporterConfigIdMutationKey() {
  return ['api', '/api/data-exporter-configs/{dataExporterConfigId}', 'PATCH'] as const
}

export function getPatchApiDataExporterConfigsDataExporterConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['data-exporter-configs']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiDataExporterConfigsDataExporterConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['data-exporter-configs'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiDataExporterConfigsDataExporterConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['data-exporter-configs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['data-exporter-configs']>['patch']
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
  const mutationDefaults = getPatchApiDataExporterConfigsDataExporterConfigIdMutationOptions<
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

export function getApiGlobalconfigQueryKey() {
  return ['api', '/api/globalconfig'] as const
}

export function getApiGlobalconfigQueryOptions(
  options?: Parameters<typeof client.api.globalconfig.get>[0],
) {
  return {
    queryKey: getApiGlobalconfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.globalconfig.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiGlobalconfig<
  TData = Extract<Awaited<ReturnType<typeof client.api.globalconfig.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.globalconfig.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.globalconfig.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.globalconfig.get>>, { error: null }>['data'],
          ReturnType<typeof getApiGlobalconfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.globalconfig.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiGlobalconfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.globalconfig.get({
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

export function getPutApiGlobalconfigMutationKey() {
  return ['api', '/api/globalconfig', 'PUT'] as const
}

export function getPutApiGlobalconfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.globalconfig.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.globalconfig.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.globalconfig.put>[0]
      options?: Parameters<typeof client.api.globalconfig.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiGlobalconfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.globalconfig.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiGlobalconfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.globalconfig.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.globalconfig.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.globalconfig.put>[0]
            options?: Parameters<typeof client.api.globalconfig.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiGlobalconfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiGlobalconfigMutationKey() {
  return ['api', '/api/globalconfig', 'PATCH'] as const
}

export function getPatchApiGlobalconfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.globalconfig.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.globalconfig.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.globalconfig.patch>[0]
      options?: Parameters<typeof client.api.globalconfig.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiGlobalconfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.globalconfig.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiGlobalconfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.globalconfig.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.globalconfig.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.globalconfig.patch>[0]
            options?: Parameters<typeof client.api.globalconfig.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiGlobalconfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiGroupsQueryKey() {
  return ['api', '/api/groups'] as const
}

export function getApiGroupsQueryOptions(options?: Parameters<typeof client.api.groups.get>[0]) {
  return {
    queryKey: getApiGroupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiGroups<
  TData = Extract<Awaited<ReturnType<typeof client.api.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.groups.get>>, { error: null }>['data'],
          ReturnType<typeof getApiGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiGroupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.groups.get({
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

export function getPostApiGroupsMutationKey() {
  return ['api', '/api/groups', 'POST'] as const
}

export function getPostApiGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.groups.post>[0]
      options?: Parameters<typeof client.api.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.groups.post>[0]
            options?: Parameters<typeof client.api.groups.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiGroupsGroupIdApikeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
) {
  return ['api', '/api/groups/{groupId}/apikeys', toValue(params)] as const
}

export function getApiGroupsGroupIdApikeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.api.groups>['apikeys']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiGroupsGroupIdApikeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .groups(toValue(params))
        .apikeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiGroupsGroupIdApikeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGroupsGroupIdApikeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.groups>['apikeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiGroupsGroupIdApikeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .groups(toValue(params))
          .apikeys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiGroupsGroupIdApikeysMutationKey() {
  return ['api', '/api/groups/{groupId}/apikeys', 'POST'] as const
}

export function getPostApiGroupsGroupIdApikeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.groups>['apikeys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.groups>['apikeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiGroupsGroupIdApikeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.groups(toValue(params)).apikeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiGroupsGroupIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.groups>['apikeys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.groups>['apikeys']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiGroupsGroupIdApikeysMutationOptions<TError, TOnMutateResult>(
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

export function getApiGroupsGroupIdApikeysClientIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
) {
  return [
    'api',
    '/api/groups/{groupId}/apikeys/{clientId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiGroupsGroupIdApikeysClientIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiGroupsGroupIdApikeysClientIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .groups(toValue(params))
        .apikeys(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiGroupsGroupIdApikeysClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGroupsGroupIdApikeysClientIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiGroupsGroupIdApikeysClientIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .groups(toValue(params))
          .apikeys(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiGroupsGroupIdApikeysClientIdMutationKey() {
  return ['api', '/api/groups/{groupId}/apikeys/{clientId}', 'PUT'] as const
}

export function getPutApiGroupsGroupIdApikeysClientIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiGroupsGroupIdApikeysClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .groups(toValue(params))
        .apikeys(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiGroupsGroupIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']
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
  const mutationDefaults = getPutApiGroupsGroupIdApikeysClientIdMutationOptions<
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

export function getDeleteApiGroupsGroupIdApikeysClientIdMutationKey() {
  return ['api', '/api/groups/{groupId}/apikeys/{clientId}', 'DELETE'] as const
}

export function getDeleteApiGroupsGroupIdApikeysClientIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiGroupsGroupIdApikeysClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .groups(toValue(params))
        .apikeys(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiGroupsGroupIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']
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
  const mutationDefaults = getDeleteApiGroupsGroupIdApikeysClientIdMutationOptions<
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

export function getPatchApiGroupsGroupIdApikeysClientIdMutationKey() {
  return ['api', '/api/groups/{groupId}/apikeys/{clientId}', 'PATCH'] as const
}

export function getPatchApiGroupsGroupIdApikeysClientIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiGroupsGroupIdApikeysClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .groups(toValue(params))
        .apikeys(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiGroupsGroupIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']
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
  const mutationDefaults = getPatchApiGroupsGroupIdApikeysClientIdMutationOptions<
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

export function getApiGroupsGroupIdApikeysClientIdQuotasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
) {
  return [
    'api',
    '/api/groups/{groupId}/apikeys/{clientId}/quotas',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiGroupsGroupIdApikeysClientIdQuotasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiGroupsGroupIdApikeysClientIdQuotasQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .groups(toValue(params))
        .apikeys(toValue(params2))
        .quotas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiGroupsGroupIdApikeysClientIdQuotas<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGroupsGroupIdApikeysClientIdQuotasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiGroupsGroupIdApikeysClientIdQuotasQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .groups(toValue(params))
          .apikeys(toValue(params2))
          .quotas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiGroupsGroupIdApikeysClientIdQuotasMutationKey() {
  return ['api', '/api/groups/{groupId}/apikeys/{clientId}/quotas', 'DELETE'] as const
}

export function getDeleteApiGroupsGroupIdApikeysClientIdQuotasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiGroupsGroupIdApikeysClientIdQuotasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .groups(toValue(params))
        .apikeys(toValue(params2))
        .quotas.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiGroupsGroupIdApikeysClientIdQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']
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
  const mutationDefaults = getDeleteApiGroupsGroupIdApikeysClientIdQuotasMutationOptions<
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

export function getApiGroupsServiceGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
) {
  return ['api', '/api/groups/{serviceGroupId}', toValue(params)] as const
}

export function getApiGroupsServiceGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.api.groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiGroupsServiceGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiGroupsServiceGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGroupsServiceGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiGroupsServiceGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiGroupsServiceGroupIdMutationKey() {
  return ['api', '/api/groups/{serviceGroupId}', 'PUT'] as const
}

export function getPutApiGroupsServiceGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.groups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiGroupsServiceGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.groups(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiGroupsServiceGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.groups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.groups>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiGroupsServiceGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiGroupsServiceGroupIdMutationKey() {
  return ['api', '/api/groups/{serviceGroupId}', 'DELETE'] as const
}

export function getDeleteApiGroupsServiceGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiGroupsServiceGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.groups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiGroupsServiceGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.groups>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiGroupsServiceGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiGroupsServiceGroupIdMutationKey() {
  return ['api', '/api/groups/{serviceGroupId}', 'PATCH'] as const
}

export function getPatchApiGroupsServiceGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.groups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.groups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.groups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiGroupsServiceGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.groups(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiGroupsServiceGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.groups>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.groups>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiGroupsServiceGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiGroupsServiceGroupIdServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
) {
  return ['api', '/api/groups/{serviceGroupId}/services', toValue(params)] as const
}

export function getApiGroupsServiceGroupIdServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.api.groups>['services']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiGroupsServiceGroupIdServicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .groups(toValue(params))
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiGroupsServiceGroupIdServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGroupsServiceGroupIdServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.groups>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiGroupsServiceGroupIdServicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .groups(toValue(params))
          .services.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiImportMutationKey() {
  return ['api', '/api/import', 'POST'] as const
}

export function getPostApiImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.import.post>[0]
      options?: Parameters<typeof client.api.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.import.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.import.post>[0]
            options?: Parameters<typeof client.api.import.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLiveQueryKey() {
  return ['api', '/api/live'] as const
}

export function getApiLiveQueryOptions(options?: Parameters<typeof client.api.live.get>[0]) {
  return {
    queryKey: getApiLiveQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.live.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLive<
  TData = Extract<Awaited<ReturnType<typeof client.api.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.live.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.live.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.live.get>>, { error: null }>['data'],
          ReturnType<typeof getApiLiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.live.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLiveQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.live.get({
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

export function getApiLiveIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.live>[0]>,
) {
  return ['api', '/api/live/{id}', toValue(params)] as const
}

export function getApiLiveIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.live>[0]>,
  options?: Parameters<ReturnType<typeof client.api.live>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLiveIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .live(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLiveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.live>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLiveIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.live>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLiveIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .live(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiOtoroshiJsonQueryKey() {
  return ['api', '/api/otoroshi.json'] as const
}

export function getApiOtoroshiJsonQueryOptions(
  options?: Parameters<(typeof client.api)['otoroshi.json']['get']>[0],
) {
  return {
    queryKey: getApiOtoroshiJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['otoroshi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOtoroshiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOtoroshiJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['otoroshi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOtoroshiJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['otoroshi.json'].get({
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

export function getPostApiOtoroshiJsonMutationKey() {
  return ['api', '/api/otoroshi.json', 'POST'] as const
}

export function getPostApiOtoroshiJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['otoroshi.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['otoroshi.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['otoroshi.json']['post']>[0]
      options?: Parameters<(typeof client.api)['otoroshi.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOtoroshiJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['otoroshi.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOtoroshiJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['otoroshi.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['otoroshi.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['otoroshi.json']['post']>[0]
            options?: Parameters<(typeof client.api)['otoroshi.json']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiOtoroshiJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiScriptsQueryKey() {
  return ['api', '/api/scripts'] as const
}

export function getApiScriptsQueryOptions(options?: Parameters<typeof client.api.scripts.get>[0]) {
  return {
    queryKey: getApiScriptsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.scripts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiScripts<
  TData = Extract<Awaited<ReturnType<typeof client.api.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.scripts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.scripts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.scripts.get>>, { error: null }>['data'],
          ReturnType<typeof getApiScriptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.scripts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiScriptsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.scripts.get({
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

export function getPostApiScriptsMutationKey() {
  return ['api', '/api/scripts', 'POST'] as const
}

export function getPostApiScriptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.scripts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.scripts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.scripts.post>[0]
      options?: Parameters<typeof client.api.scripts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiScriptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.scripts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiScripts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.scripts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.scripts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.scripts.post>[0]
            options?: Parameters<typeof client.api.scripts.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiScriptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiScriptsCompileMutationKey() {
  return ['api', '/api/scripts/_compile', 'POST'] as const
}

export function getPostApiScriptsCompileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.scripts._compile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.scripts._compile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.scripts._compile.post>[0]
      options?: Parameters<typeof client.api.scripts._compile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiScriptsCompileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.scripts._compile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiScriptsCompile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.scripts._compile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.scripts._compile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.scripts._compile.post>[0]
            options?: Parameters<typeof client.api.scripts._compile.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiScriptsCompileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiScriptsScriptIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.scripts>[0]>,
) {
  return ['api', '/api/scripts/{scriptId}', toValue(params)] as const
}

export function getApiScriptsScriptIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.scripts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.scripts>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiScriptsScriptIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .scripts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiScriptsScriptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.scripts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiScriptsScriptIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.scripts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiScriptsScriptIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .scripts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiScriptsScriptIdMutationKey() {
  return ['api', '/api/scripts/{scriptId}', 'PUT'] as const
}

export function getPutApiScriptsScriptIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.scripts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.scripts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.scripts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.scripts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiScriptsScriptIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.scripts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiScriptsScriptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.scripts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.scripts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.scripts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.scripts>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiScriptsScriptIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiScriptsScriptIdMutationKey() {
  return ['api', '/api/scripts/{scriptId}', 'DELETE'] as const
}

export function getDeleteApiScriptsScriptIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.scripts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.scripts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.scripts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.scripts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiScriptsScriptIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.scripts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiScriptsScriptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.scripts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.scripts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.scripts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.scripts>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiScriptsScriptIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiScriptsScriptIdMutationKey() {
  return ['api', '/api/scripts/{scriptId}', 'PATCH'] as const
}

export function getPatchApiScriptsScriptIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.scripts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.scripts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.scripts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.scripts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiScriptsScriptIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.scripts(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiScriptsScriptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.scripts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.scripts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.scripts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.scripts>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiScriptsScriptIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiServicesQueryKey() {
  return ['api', '/api/services'] as const
}

export function getApiServicesQueryOptions(
  options?: Parameters<typeof client.api.services.get>[0],
) {
  return {
    queryKey: getApiServicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiServices<
  TData = Extract<Awaited<ReturnType<typeof client.api.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.services.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.services.get>>, { error: null }>['data'],
          ReturnType<typeof getApiServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiServicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.services.get({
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

export function getPostApiServicesMutationKey() {
  return ['api', '/api/services', 'POST'] as const
}

export function getPostApiServicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.services.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.services.post>[0]
      options?: Parameters<typeof client.api.services.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiServices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.services.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.services.post>[0]
            options?: Parameters<typeof client.api.services.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiServicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiServicesServiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
) {
  return ['api', '/api/services/{serviceId}', toValue(params)] as const
}

export function getApiServicesServiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: Parameters<ReturnType<typeof client.api.services>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiServicesServiceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiServicesServiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiServicesServiceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiServicesServiceIdMutationKey() {
  return ['api', '/api/services/{serviceId}', 'PUT'] as const
}

export function getPutApiServicesServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.services>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.services>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiServicesServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.services(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.services>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiServicesServiceIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiServicesServiceIdMutationKey() {
  return ['api', '/api/services/{serviceId}', 'DELETE'] as const
}

export function getDeleteApiServicesServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.services>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.services>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiServicesServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.services(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.services>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiServicesServiceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiServicesServiceIdMutationKey() {
  return ['api', '/api/services/{serviceId}', 'PATCH'] as const
}

export function getPatchApiServicesServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.services>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.services>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiServicesServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.services(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.services>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiServicesServiceIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiServicesServiceIdApikeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
) {
  return ['api', '/api/services/{serviceId}/apikeys', toValue(params)] as const
}

export function getApiServicesServiceIdApikeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: Parameters<ReturnType<typeof client.api.services>['apikeys']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiServicesServiceIdApikeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .apikeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiServicesServiceIdApikeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiServicesServiceIdApikeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.services>['apikeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiServicesServiceIdApikeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .services(toValue(params))
          .apikeys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiServicesServiceIdApikeysMutationKey() {
  return ['api', '/api/services/{serviceId}/apikeys', 'POST'] as const
}

export function getPostApiServicesServiceIdApikeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.services>['apikeys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.services>['apikeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiServicesServiceIdApikeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.services(toValue(params)).apikeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiServicesServiceIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.services>['apikeys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['apikeys']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiServicesServiceIdApikeysMutationOptions<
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

export function getApiServicesServiceIdApikeysClientIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
) {
  return [
    'api',
    '/api/services/{serviceId}/apikeys/{clientId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiServicesServiceIdApikeysClientIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiServicesServiceIdApikeysClientIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .apikeys(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiServicesServiceIdApikeysClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiServicesServiceIdApikeysClientIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiServicesServiceIdApikeysClientIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .services(toValue(params))
          .apikeys(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiServicesServiceIdApikeysClientIdMutationKey() {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}', 'PUT'] as const
}

export function getPutApiServicesServiceIdApikeysClientIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiServicesServiceIdApikeysClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .apikeys(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiServicesServiceIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']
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
  const mutationDefaults = getPutApiServicesServiceIdApikeysClientIdMutationOptions<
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

export function getDeleteApiServicesServiceIdApikeysClientIdMutationKey() {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}', 'DELETE'] as const
}

export function getDeleteApiServicesServiceIdApikeysClientIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiServicesServiceIdApikeysClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .apikeys(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiServicesServiceIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']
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
  const mutationDefaults = getDeleteApiServicesServiceIdApikeysClientIdMutationOptions<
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

export function getPatchApiServicesServiceIdApikeysClientIdMutationKey() {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}', 'PATCH'] as const
}

export function getPatchApiServicesServiceIdApikeysClientIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiServicesServiceIdApikeysClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .apikeys(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiServicesServiceIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']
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
  const mutationDefaults = getPatchApiServicesServiceIdApikeysClientIdMutationOptions<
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

export function getApiServicesServiceIdApikeysClientIdGroupQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
) {
  return [
    'api',
    '/api/services/{serviceId}/apikeys/{clientId}/group',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiServicesServiceIdApikeysClientIdGroupQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiServicesServiceIdApikeysClientIdGroupQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .apikeys(toValue(params2))
        .group.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiServicesServiceIdApikeysClientIdGroup<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiServicesServiceIdApikeysClientIdGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiServicesServiceIdApikeysClientIdGroupQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .services(toValue(params))
          .apikeys(toValue(params2))
          .group.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiServicesServiceIdApikeysClientIdQuotasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
) {
  return [
    'api',
    '/api/services/{serviceId}/apikeys/{clientId}/quotas',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiServicesServiceIdApikeysClientIdQuotasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiServicesServiceIdApikeysClientIdQuotasQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .apikeys(toValue(params2))
        .quotas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiServicesServiceIdApikeysClientIdQuotas<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiServicesServiceIdApikeysClientIdQuotasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiServicesServiceIdApikeysClientIdQuotasQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .services(toValue(params))
          .apikeys(toValue(params2))
          .quotas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiServicesServiceIdApikeysClientIdQuotasMutationKey() {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}/quotas', 'DELETE'] as const
}

export function getDeleteApiServicesServiceIdApikeysClientIdQuotasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiServicesServiceIdApikeysClientIdQuotasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .apikeys(toValue(params2))
        .quotas.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiServicesServiceIdApikeysClientIdQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.services>['apikeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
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
  const mutationDefaults = getDeleteApiServicesServiceIdApikeysClientIdQuotasMutationOptions<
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

export function getApiServicesServiceIdTargetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
) {
  return ['api', '/api/services/{serviceId}/targets', toValue(params)] as const
}

export function getApiServicesServiceIdTargetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: Parameters<ReturnType<typeof client.api.services>['targets']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiServicesServiceIdTargetsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .targets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiServicesServiceIdTargets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiServicesServiceIdTargetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.services>['targets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiServicesServiceIdTargetsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .services(toValue(params))
          .targets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiServicesServiceIdTargetsMutationKey() {
  return ['api', '/api/services/{serviceId}/targets', 'POST'] as const
}

export function getPostApiServicesServiceIdTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.services>['targets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.services>['targets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiServicesServiceIdTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.services(toValue(params)).targets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiServicesServiceIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.services>['targets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['targets']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiServicesServiceIdTargetsMutationOptions<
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

export function getDeleteApiServicesServiceIdTargetsMutationKey() {
  return ['api', '/api/services/{serviceId}/targets', 'DELETE'] as const
}

export function getDeleteApiServicesServiceIdTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.services>['targets']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.services>['targets']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiServicesServiceIdTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .targets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiServicesServiceIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.services>['targets']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['targets']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiServicesServiceIdTargetsMutationOptions<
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

export function getPatchApiServicesServiceIdTargetsMutationKey() {
  return ['api', '/api/services/{serviceId}/targets', 'PATCH'] as const
}

export function getPatchApiServicesServiceIdTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.services>['targets']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.services>['targets']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiServicesServiceIdTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .targets.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiServicesServiceIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.services>['targets']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['targets']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiServicesServiceIdTargetsMutationOptions<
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

export function getApiServicesServiceIdTemplateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
) {
  return ['api', '/api/services/{serviceId}/template', toValue(params)] as const
}

export function getApiServicesServiceIdTemplateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: Parameters<ReturnType<typeof client.api.services>['template']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiServicesServiceIdTemplateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .template.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiServicesServiceIdTemplate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiServicesServiceIdTemplateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.services>['template']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiServicesServiceIdTemplateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .services(toValue(params))
          .template.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiServicesServiceIdTemplateMutationKey() {
  return ['api', '/api/services/{serviceId}/template', 'PUT'] as const
}

export function getPutApiServicesServiceIdTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.services>['template']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.services>['template']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiServicesServiceIdTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.services(toValue(params)).template.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiServicesServiceIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.services>['template']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['template']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiServicesServiceIdTemplateMutationOptions<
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

export function getPostApiServicesServiceIdTemplateMutationKey() {
  return ['api', '/api/services/{serviceId}/template', 'POST'] as const
}

export function getPostApiServicesServiceIdTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.services>['template']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.services>['template']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiServicesServiceIdTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiServicesServiceIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.services>['template']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['template']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiServicesServiceIdTemplateMutationOptions<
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

export function getDeleteApiServicesServiceIdTemplateMutationKey() {
  return ['api', '/api/services/{serviceId}/template', 'DELETE'] as const
}

export function getDeleteApiServicesServiceIdTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.services>['template']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.services>['template']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiServicesServiceIdTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .services(toValue(params))
        .template.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiServicesServiceIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.services>['template']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['template']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiServicesServiceIdTemplateMutationOptions<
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

export function getPostApiSnowmonkeyStartMutationKey() {
  return ['api', '/api/snowmonkey/_start', 'POST'] as const
}

export function getPostApiSnowmonkeyStartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey._start.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.snowmonkey._start.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.snowmonkey._start.post>[0]
      options?: Parameters<typeof client.api.snowmonkey._start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSnowmonkeyStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.snowmonkey._start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSnowmonkeyStart<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey._start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.snowmonkey._start.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.snowmonkey._start.post>[0]
            options?: Parameters<typeof client.api.snowmonkey._start.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSnowmonkeyStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiSnowmonkeyStopMutationKey() {
  return ['api', '/api/snowmonkey/_stop', 'POST'] as const
}

export function getPostApiSnowmonkeyStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey._stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.snowmonkey._stop.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.snowmonkey._stop.post>[0]
      options?: Parameters<typeof client.api.snowmonkey._stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSnowmonkeyStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.snowmonkey._stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSnowmonkeyStop<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey._stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.snowmonkey._stop.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.snowmonkey._stop.post>[0]
            options?: Parameters<typeof client.api.snowmonkey._stop.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSnowmonkeyStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSnowmonkeyConfigQueryKey() {
  return ['api', '/api/snowmonkey/config'] as const
}

export function getApiSnowmonkeyConfigQueryOptions(
  options?: Parameters<typeof client.api.snowmonkey.config.get>[0],
) {
  return {
    queryKey: getApiSnowmonkeyConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.snowmonkey.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSnowmonkeyConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSnowmonkeyConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.snowmonkey.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSnowmonkeyConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.snowmonkey.config.get({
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

export function getPutApiSnowmonkeyConfigMutationKey() {
  return ['api', '/api/snowmonkey/config', 'PUT'] as const
}

export function getPutApiSnowmonkeyConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.config.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.snowmonkey.config.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.snowmonkey.config.put>[0]
      options?: Parameters<typeof client.api.snowmonkey.config.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiSnowmonkeyConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.snowmonkey.config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiSnowmonkeyConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.config.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.snowmonkey.config.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.snowmonkey.config.put>[0]
            options?: Parameters<typeof client.api.snowmonkey.config.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiSnowmonkeyConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiSnowmonkeyConfigMutationKey() {
  return ['api', '/api/snowmonkey/config', 'PATCH'] as const
}

export function getPatchApiSnowmonkeyConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.config.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.snowmonkey.config.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.snowmonkey.config.patch>[0]
      options?: Parameters<typeof client.api.snowmonkey.config.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiSnowmonkeyConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.snowmonkey.config.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiSnowmonkeyConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.config.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.snowmonkey.config.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.snowmonkey.config.patch>[0]
            options?: Parameters<typeof client.api.snowmonkey.config.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiSnowmonkeyConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSnowmonkeyOutagesQueryKey() {
  return ['api', '/api/snowmonkey/outages'] as const
}

export function getApiSnowmonkeyOutagesQueryOptions(
  options?: Parameters<typeof client.api.snowmonkey.outages.get>[0],
) {
  return {
    queryKey: getApiSnowmonkeyOutagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.snowmonkey.outages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSnowmonkeyOutages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSnowmonkeyOutagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.snowmonkey.outages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSnowmonkeyOutagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.snowmonkey.outages.get({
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

export function getDeleteApiSnowmonkeyOutagesMutationKey() {
  return ['api', '/api/snowmonkey/outages', 'DELETE'] as const
}

export function getDeleteApiSnowmonkeyOutagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.outages.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.snowmonkey.outages.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.snowmonkey.outages.delete>[0]
      options?: Parameters<typeof client.api.snowmonkey.outages.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSnowmonkeyOutagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.snowmonkey.outages.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSnowmonkeyOutages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.outages.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.snowmonkey.outages.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.snowmonkey.outages.delete>[0]
            options?: Parameters<typeof client.api.snowmonkey.outages.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiSnowmonkeyOutagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiVerifiersQueryKey() {
  return ['api', '/api/verifiers'] as const
}

export function getApiVerifiersQueryOptions(
  options?: Parameters<typeof client.api.verifiers.get>[0],
) {
  return {
    queryKey: getApiVerifiersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.verifiers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiVerifiers<
  TData = Extract<Awaited<ReturnType<typeof client.api.verifiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.verifiers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.verifiers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.verifiers.get>>, { error: null }>['data'],
          ReturnType<typeof getApiVerifiersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.verifiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVerifiersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.verifiers.get({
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

export function getPostApiVerifiersMutationKey() {
  return ['api', '/api/verifiers', 'POST'] as const
}

export function getPostApiVerifiersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.verifiers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.verifiers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.verifiers.post>[0]
      options?: Parameters<typeof client.api.verifiers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiVerifiersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.verifiers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiVerifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.verifiers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.verifiers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.verifiers.post>[0]
            options?: Parameters<typeof client.api.verifiers.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiVerifiersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiVerifiersVerifierIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.verifiers>[0]>,
) {
  return ['api', '/api/verifiers/{verifierId}', toValue(params)] as const
}

export function getApiVerifiersVerifierIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.verifiers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.verifiers>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiVerifiersVerifierIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .verifiers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiVerifiersVerifierId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.verifiers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVerifiersVerifierIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.verifiers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiVerifiersVerifierIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .verifiers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiVerifiersVerifierIdMutationKey() {
  return ['api', '/api/verifiers/{verifierId}', 'PUT'] as const
}

export function getPutApiVerifiersVerifierIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.verifiers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.verifiers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.verifiers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiVerifiersVerifierIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.verifiers(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiVerifiersVerifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.verifiers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.verifiers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.verifiers>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiVerifiersVerifierIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiVerifiersVerifierIdMutationKey() {
  return ['api', '/api/verifiers/{verifierId}', 'DELETE'] as const
}

export function getDeleteApiVerifiersVerifierIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.verifiers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.verifiers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.verifiers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiVerifiersVerifierIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.verifiers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiVerifiersVerifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.verifiers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.verifiers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.verifiers>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiVerifiersVerifierIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiVerifiersVerifierIdMutationKey() {
  return ['api', '/api/verifiers/{verifierId}', 'PATCH'] as const
}

export function getPatchApiVerifiersVerifierIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.verifiers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.verifiers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.verifiers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiVerifiersVerifierIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.verifiers(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiVerifiersVerifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.verifiers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.verifiers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.verifiers>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiVerifiersVerifierIdMutationOptions<TError, TOnMutateResult>(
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

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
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

export function getLinesQueryKey() {
  return ['lines', '/lines'] as const
}

export function getLinesQueryOptions(options?: Parameters<typeof client.lines.get>[0]) {
  return {
    queryKey: getLinesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLines<
  TData = Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lines.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
          ReturnType<typeof getLinesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLinesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lines.get({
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

export function getLinesLineServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lines>[0]>,
) {
  return ['lines', '/lines/{line}/services', toValue(params)] as const
}

export function getLinesLineServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lines>[0]>,
  options?: Parameters<ReturnType<typeof client.lines>['services']['get']>[0],
) {
  return {
    queryKey: computed(() => getLinesLineServicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lines(toValue(params))
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLinesLineServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lines>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLinesLineServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lines>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLinesLineServicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lines(toValue(params))
          .services.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNewApikeyQueryKey() {
  return ['new', '/new/apikey'] as const
}

export function getNewApikeyQueryOptions(options?: Parameters<typeof client.new.apikey.get>[0]) {
  return {
    queryKey: getNewApikeyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.new.apikey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNewApikey<
  TData = Extract<Awaited<ReturnType<typeof client.new.apikey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.new.apikey.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.new.apikey.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.new.apikey.get>>, { error: null }>['data'],
          ReturnType<typeof getNewApikeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.new.apikey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNewApikeyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.new.apikey.get({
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

export function getNewGroupQueryKey() {
  return ['new', '/new/group'] as const
}

export function getNewGroupQueryOptions(options?: Parameters<typeof client.new.group.get>[0]) {
  return {
    queryKey: getNewGroupQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.new.group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNewGroup<
  TData = Extract<Awaited<ReturnType<typeof client.new.group.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.new.group.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.new.group.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.new.group.get>>, { error: null }>['data'],
          ReturnType<typeof getNewGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.new.group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNewGroupQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.new.group.get({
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

export function getNewServiceQueryKey() {
  return ['new', '/new/service'] as const
}

export function getNewServiceQueryOptions(options?: Parameters<typeof client.new.service.get>[0]) {
  return {
    queryKey: getNewServiceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.new.service.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNewService<
  TData = Extract<Awaited<ReturnType<typeof client.new.service.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.new.service.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.new.service.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.new.service.get>>, { error: null }>['data'],
          ReturnType<typeof getNewServiceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.new.service.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNewServiceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.new.service.get({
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
