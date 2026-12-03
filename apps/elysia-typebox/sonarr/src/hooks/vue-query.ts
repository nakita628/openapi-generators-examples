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

export function getContentKey() {
  return ['content'] as const
}

export function getFeedKey() {
  return ['feed'] as const
}

export function getLoggedoutKey() {
  return ['loggedout'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getLogoutKey() {
  return ['logout'] as const
}

export function getPingKey() {
  return ['ping'] as const
}

export function getResetPasswordKey() {
  return ['reset-password'] as const
}

export function getPathKey() {
  return ['{path}'] as const
}

export function getApiQueryKey() {
  return ['api', '/api'] as const
}

export function getApiQueryOptions(options?: Parameters<typeof client.api.get>[0]) {
  return {
    queryKey: getApiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApi<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
          ReturnType<typeof getApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.get({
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

export function getLoginSsoQueryKey(options?: Parameters<typeof client.login.sso.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['login', '/login/sso', keyArgs] as const
}

export function getLoginSsoQueryOptions(options?: Parameters<typeof client.login.sso.get>[0]) {
  return {
    queryKey: getLoginSsoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.login.sso.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLoginSso<
  TData = Extract<Awaited<ReturnType<typeof client.login.sso.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.sso.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.login.sso.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.login.sso.get>>, { error: null }>['data'],
          ReturnType<typeof getLoginSsoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.login.sso.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLoginSsoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.login.sso.get({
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

export function getLoginQueryKey() {
  return ['login', '/login'] as const
}

export function getLoginQueryOptions(options?: Parameters<typeof client.login.get>[0]) {
  return {
    queryKey: getLoginQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogin<
  TData = Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
          ReturnType<typeof getLoginQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLoginQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.login.get({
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

export function getPostLoginMutationKey() {
  return ['login', '/login', 'POST'] as const
}

export function getPostLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.login.post>[0]
      options?: Parameters<typeof client.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.login.post>[0]
            options?: Parameters<typeof client.login.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostResetPasswordRequestMutationKey() {
  return ['reset-password', '/reset-password/request', 'POST'] as const
}

export function getPostResetPasswordRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reset-password']['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['reset-password']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['reset-password']['request']['post']>[0]
      options?: Parameters<(typeof client)['reset-password']['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResetPasswordRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reset-password'].request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResetPasswordRequest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reset-password']['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['reset-password']['request']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['reset-password']['request']['post']>[0]
            options?: Parameters<(typeof client)['reset-password']['request']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResetPasswordRequestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostResetPasswordMutationKey() {
  return ['reset-password', '/reset-password', 'POST'] as const
}

export function getPostResetPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reset-password']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['reset-password']['post']>[0]
      options?: Parameters<(typeof client)['reset-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reset-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResetPassword<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reset-password']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['reset-password']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['reset-password']['post']>[0]
            options?: Parameters<(typeof client)['reset-password']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResetPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLogoutQueryKey() {
  return ['logout', '/logout'] as const
}

export function getLogoutQueryOptions(options?: Parameters<typeof client.logout.get>[0]) {
  return {
    queryKey: getLogoutQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogout<
  TData = Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
          ReturnType<typeof getLogoutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogoutQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logout.get({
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

export function getApiV3AutotaggingQueryKey() {
  return ['api', '/api/v3/autotagging'] as const
}

export function getApiV3AutotaggingQueryOptions(
  options?: Parameters<typeof client.api.v3.autotagging.get>[0],
) {
  return {
    queryKey: getApiV3AutotaggingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.autotagging.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Autotagging<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.autotagging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.autotagging.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.autotagging.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AutotaggingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.autotagging.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3AutotaggingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.autotagging.get({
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

export function getPostApiV3AutotaggingMutationKey() {
  return ['api', '/api/v3/autotagging', 'POST'] as const
}

export function getPostApiV3AutotaggingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.autotagging.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.autotagging.post>[0]
      options?: Parameters<typeof client.api.v3.autotagging.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AutotaggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.autotagging.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Autotagging<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.autotagging.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.autotagging.post>[0]
            options?: Parameters<typeof client.api.v3.autotagging.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3AutotaggingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3AutotaggingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.autotagging>[0]>,
) {
  return ['api', '/api/v3/autotagging/{id}', toValue(params)] as const
}

export function getApiV3AutotaggingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.autotagging>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AutotaggingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .autotagging(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AutotaggingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.autotagging>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AutotaggingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3AutotaggingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .autotagging(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3AutotaggingIdMutationKey() {
  return ['api', '/api/v3/autotagging/{id}', 'PUT'] as const
}

export function getPutApiV3AutotaggingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.autotagging>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3AutotaggingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.autotagging(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3AutotaggingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.autotagging>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3AutotaggingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3AutotaggingIdMutationKey() {
  return ['api', '/api/v3/autotagging/{id}', 'DELETE'] as const
}

export function getDeleteApiV3AutotaggingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.autotagging>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AutotaggingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.autotagging(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3AutotaggingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.autotagging>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3AutotaggingIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3AutotaggingSchemaQueryKey() {
  return ['api', '/api/v3/autotagging/schema'] as const
}

export function getApiV3AutotaggingSchemaQueryOptions(
  options?: Parameters<typeof client.api.v3.autotagging.schema.get>[0],
) {
  return {
    queryKey: getApiV3AutotaggingSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.autotagging.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AutotaggingSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AutotaggingSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.autotagging.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3AutotaggingSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.autotagging.schema.get({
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

export function getApiV3SystemBackupQueryKey() {
  return ['api', '/api/v3/system/backup'] as const
}

export function getApiV3SystemBackupQueryOptions(
  options?: Parameters<typeof client.api.v3.system.backup.get>[0],
) {
  return {
    queryKey: getApiV3SystemBackupQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.system.backup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3SystemBackup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.backup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.backup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.system.backup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.system.backup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3SystemBackupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.backup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3SystemBackupQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.system.backup.get({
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

export function getDeleteApiV3SystemBackupIdMutationKey() {
  return ['api', '/api/v3/system/backup/{id}', 'DELETE'] as const
}

export function getDeleteApiV3SystemBackupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.system.backup>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3SystemBackupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.system
        .backup(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3SystemBackupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.system.backup>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3SystemBackupIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV3SystemBackupRestoreIdMutationKey() {
  return ['api', '/api/v3/system/backup/restore/{id}', 'POST'] as const
}

export function getPostApiV3SystemBackupRestoreIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.system.backup.restore>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup.restore>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3SystemBackupRestoreIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.system.backup
        .restore(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3SystemBackupRestoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.system.backup.restore>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup.restore>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3SystemBackupRestoreIdMutationOptions<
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

export function getPostApiV3SystemBackupRestoreUploadMutationKey() {
  return ['api', '/api/v3/system/backup/restore/upload', 'POST'] as const
}

export function getPostApiV3SystemBackupRestoreUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.system.backup.restore.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.system.backup.restore.upload.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[0]
      options?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3SystemBackupRestoreUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.system.backup.restore.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3SystemBackupRestoreUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.system.backup.restore.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.system.backup.restore.upload.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[0]
            options?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3SystemBackupRestoreUploadMutationOptions<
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

export function getApiV3BlocklistQueryKey(
  options?: Parameters<typeof client.api.v3.blocklist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/blocklist', keyArgs] as const
}

export function getApiV3BlocklistQueryOptions(
  options?: Parameters<typeof client.api.v3.blocklist.get>[0],
) {
  return {
    queryKey: getApiV3BlocklistQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.blocklist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Blocklist<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3BlocklistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.blocklist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3BlocklistQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.blocklist.get({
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

export function getDeleteApiV3BlocklistIdMutationKey() {
  return ['api', '/api/v3/blocklist/{id}', 'DELETE'] as const
}

export function getDeleteApiV3BlocklistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.blocklist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.blocklist>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.blocklist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3BlocklistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.blocklist(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3BlocklistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.blocklist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.blocklist>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.blocklist>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3BlocklistIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3BlocklistBulkMutationKey() {
  return ['api', '/api/v3/blocklist/bulk', 'DELETE'] as const
}

export function getDeleteApiV3BlocklistBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.blocklist.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.blocklist.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.blocklist.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3BlocklistBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.blocklist.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3BlocklistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.blocklist.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.blocklist.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.blocklist.bulk.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3BlocklistBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CalendarQueryKey(
  options?: Parameters<typeof client.api.v3.calendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/calendar', keyArgs] as const
}

export function getApiV3CalendarQueryOptions(
  options?: Parameters<typeof client.api.v3.calendar.get>[0],
) {
  return {
    queryKey: getApiV3CalendarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Calendar<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.calendar.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.calendar.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3CalendarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3CalendarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.calendar.get({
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

export function getApiV3CalendarIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.calendar>[0]>,
) {
  return ['api', '/api/v3/calendar/{id}', toValue(params)] as const
}

export function getApiV3CalendarIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.calendar>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.calendar>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3CalendarIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .calendar(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3CalendarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.calendar>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.calendar>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.calendar>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.calendar>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.calendar>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3CalendarIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.calendar>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3CalendarIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .calendar(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFeedV3CalendarSonarrIcsQueryKey(
  options?: Parameters<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feed', '/feed/v3/calendar/sonarr.ics', keyArgs] as const
}

export function getFeedV3CalendarSonarrIcsQueryOptions(
  options?: Parameters<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>[0],
) {
  return {
    queryKey: getFeedV3CalendarSonarrIcsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.feed.v3.calendar['sonarr.ics'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeedV3CalendarSonarrIcs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFeedV3CalendarSonarrIcsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeedV3CalendarSonarrIcsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.feed.v3.calendar['sonarr.ics'].get({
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

export function getApiV3CommandQueryKey() {
  return ['api', '/api/v3/command'] as const
}

export function getApiV3CommandQueryOptions(
  options?: Parameters<typeof client.api.v3.command.get>[0],
) {
  return {
    queryKey: getApiV3CommandQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.command.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Command<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.command.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.command.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.command.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.command.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3CommandQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.command.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3CommandQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.command.get({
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

export function getPostApiV3CommandMutationKey() {
  return ['api', '/api/v3/command', 'POST'] as const
}

export function getPostApiV3CommandMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.command.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.command.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.command.post>[0]
      options?: Parameters<typeof client.api.v3.command.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3CommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.command.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Command<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.command.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.command.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.command.post>[0]
            options?: Parameters<typeof client.api.v3.command.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3CommandMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CommandIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.command>[0]>,
) {
  return ['api', '/api/v3/command/{id}', toValue(params)] as const
}

export function getApiV3CommandIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.command>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.command>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3CommandIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .command(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3CommandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.command>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3CommandIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.command>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3CommandIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .command(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV3CommandIdMutationKey() {
  return ['api', '/api/v3/command/{id}', 'DELETE'] as const
}

export function getDeleteApiV3CommandIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.command>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3CommandIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.command(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3CommandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.command>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3CommandIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CustomfilterQueryKey() {
  return ['api', '/api/v3/customfilter'] as const
}

export function getApiV3CustomfilterQueryOptions(
  options?: Parameters<typeof client.api.v3.customfilter.get>[0],
) {
  return {
    queryKey: getApiV3CustomfilterQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.customfilter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Customfilter<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.customfilter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customfilter.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.customfilter.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.customfilter.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3CustomfilterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.customfilter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3CustomfilterQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.customfilter.get({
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

export function getPostApiV3CustomfilterMutationKey() {
  return ['api', '/api/v3/customfilter', 'POST'] as const
}

export function getPostApiV3CustomfilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customfilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.customfilter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.customfilter.post>[0]
      options?: Parameters<typeof client.api.v3.customfilter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3CustomfilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customfilter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Customfilter<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customfilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.customfilter.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.customfilter.post>[0]
            options?: Parameters<typeof client.api.v3.customfilter.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3CustomfilterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CustomfilterIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customfilter>[0]>,
) {
  return ['api', '/api/v3/customfilter/{id}', toValue(params)] as const
}

export function getApiV3CustomfilterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customfilter>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3CustomfilterIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .customfilter(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3CustomfilterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customfilter>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3CustomfilterIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3CustomfilterIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .customfilter(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3CustomfilterIdMutationKey() {
  return ['api', '/api/v3/customfilter/{id}', 'PUT'] as const
}

export function getPutApiV3CustomfilterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customfilter>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3CustomfilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customfilter(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3CustomfilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customfilter>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3CustomfilterIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3CustomfilterIdMutationKey() {
  return ['api', '/api/v3/customfilter/{id}', 'DELETE'] as const
}

export function getDeleteApiV3CustomfilterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customfilter>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3CustomfilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .customfilter(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3CustomfilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customfilter>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3CustomfilterIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3CustomformatQueryKey() {
  return ['api', '/api/v3/customformat'] as const
}

export function getApiV3CustomformatQueryOptions(
  options?: Parameters<typeof client.api.v3.customformat.get>[0],
) {
  return {
    queryKey: getApiV3CustomformatQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.customformat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Customformat<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.customformat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.customformat.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.customformat.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3CustomformatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.customformat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3CustomformatQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.customformat.get({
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

export function getPostApiV3CustomformatMutationKey() {
  return ['api', '/api/v3/customformat', 'POST'] as const
}

export function getPostApiV3CustomformatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.customformat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.customformat.post>[0]
      options?: Parameters<typeof client.api.v3.customformat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3CustomformatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customformat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Customformat<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.customformat.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.customformat.post>[0]
            options?: Parameters<typeof client.api.v3.customformat.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3CustomformatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CustomformatIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customformat>[0]>,
) {
  return ['api', '/api/v3/customformat/{id}', toValue(params)] as const
}

export function getApiV3CustomformatIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customformat>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.customformat>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3CustomformatIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .customformat(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3CustomformatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customformat>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3CustomformatIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.customformat>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3CustomformatIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .customformat(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3CustomformatIdMutationKey() {
  return ['api', '/api/v3/customformat/{id}', 'PUT'] as const
}

export function getPutApiV3CustomformatIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customformat>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3CustomformatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customformat(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3CustomformatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customformat>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3CustomformatIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3CustomformatIdMutationKey() {
  return ['api', '/api/v3/customformat/{id}', 'DELETE'] as const
}

export function getDeleteApiV3CustomformatIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customformat>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3CustomformatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .customformat(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3CustomformatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.customformat>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3CustomformatIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV3CustomformatBulkMutationKey() {
  return ['api', '/api/v3/customformat/bulk', 'PUT'] as const
}

export function getPutApiV3CustomformatBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.customformat.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.customformat.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.customformat.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3CustomformatBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customformat.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3CustomformatBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.customformat.bulk.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.customformat.bulk.put>[0]
            options?: Parameters<typeof client.api.v3.customformat.bulk.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3CustomformatBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3CustomformatBulkMutationKey() {
  return ['api', '/api/v3/customformat/bulk', 'DELETE'] as const
}

export function getDeleteApiV3CustomformatBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.customformat.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.customformat.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.customformat.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.customformat.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3CustomformatBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customformat.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3CustomformatBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.customformat.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.customformat.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.customformat.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.customformat.bulk.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3CustomformatBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CustomformatSchemaQueryKey() {
  return ['api', '/api/v3/customformat/schema'] as const
}

export function getApiV3CustomformatSchemaQueryOptions(
  options?: Parameters<typeof client.api.v3.customformat.schema.get>[0],
) {
  return {
    queryKey: getApiV3CustomformatSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.customformat.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3CustomformatSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3CustomformatSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.customformat.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3CustomformatSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.customformat.schema.get({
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

export function getApiV3WantedCutoffQueryKey(
  options?: Parameters<typeof client.api.v3.wanted.cutoff.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/wanted/cutoff', keyArgs] as const
}

export function getApiV3WantedCutoffQueryOptions(
  options?: Parameters<typeof client.api.v3.wanted.cutoff.get>[0],
) {
  return {
    queryKey: getApiV3WantedCutoffQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.wanted.cutoff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3WantedCutoff<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3WantedCutoffQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.wanted.cutoff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3WantedCutoffQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.wanted.cutoff.get({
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

export function getApiV3WantedCutoffIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.wanted.cutoff>[0]>,
) {
  return ['api', '/api/v3/wanted/cutoff/{id}', toValue(params)] as const
}

export function getApiV3WantedCutoffIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.wanted.cutoff>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3WantedCutoffIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.wanted
        .cutoff(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3WantedCutoffId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.wanted.cutoff>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3WantedCutoffIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3WantedCutoffIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.wanted
          .cutoff(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3DelayprofileQueryKey() {
  return ['api', '/api/v3/delayprofile'] as const
}

export function getApiV3DelayprofileQueryOptions(
  options?: Parameters<typeof client.api.v3.delayprofile.get>[0],
) {
  return {
    queryKey: getApiV3DelayprofileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.delayprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Delayprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3DelayprofileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.delayprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3DelayprofileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.delayprofile.get({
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

export function getPostApiV3DelayprofileMutationKey() {
  return ['api', '/api/v3/delayprofile', 'POST'] as const
}

export function getPostApiV3DelayprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.delayprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.delayprofile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.delayprofile.post>[0]
      options?: Parameters<typeof client.api.v3.delayprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3DelayprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.delayprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Delayprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.delayprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.delayprofile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.delayprofile.post>[0]
            options?: Parameters<typeof client.api.v3.delayprofile.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3DelayprofileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3DelayprofileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.delayprofile>[0]>,
) {
  return ['api', '/api/v3/delayprofile/{id}', toValue(params)] as const
}

export function getApiV3DelayprofileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.delayprofile>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3DelayprofileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .delayprofile(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3DelayprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.delayprofile>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3DelayprofileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3DelayprofileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .delayprofile(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3DelayprofileIdMutationKey() {
  return ['api', '/api/v3/delayprofile/{id}', 'PUT'] as const
}

export function getPutApiV3DelayprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.delayprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3DelayprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.delayprofile(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3DelayprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.delayprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3DelayprofileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3DelayprofileIdMutationKey() {
  return ['api', '/api/v3/delayprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV3DelayprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.delayprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3DelayprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .delayprofile(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3DelayprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.delayprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3DelayprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV3DelayprofileReorderIdMutationKey() {
  return ['api', '/api/v3/delayprofile/reorder/{id}', 'PUT'] as const
}

export function getPutApiV3DelayprofileReorderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.delayprofile.reorder>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3DelayprofileReorderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.delayprofile
        .reorder(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3DelayprofileReorderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.delayprofile.reorder>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3DelayprofileReorderIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3DiskspaceQueryKey() {
  return ['api', '/api/v3/diskspace'] as const
}

export function getApiV3DiskspaceQueryOptions(
  options?: Parameters<typeof client.api.v3.diskspace.get>[0],
) {
  return {
    queryKey: getApiV3DiskspaceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.diskspace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Diskspace<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3DiskspaceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.diskspace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3DiskspaceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.diskspace.get({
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

export function getApiV3DownloadclientQueryKey() {
  return ['api', '/api/v3/downloadclient'] as const
}

export function getApiV3DownloadclientQueryOptions(
  options?: Parameters<typeof client.api.v3.downloadclient.get>[0],
) {
  return {
    queryKey: getApiV3DownloadclientQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.downloadclient.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Downloadclient<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3DownloadclientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.downloadclient.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3DownloadclientQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.downloadclient.get({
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

export function getPostApiV3DownloadclientMutationKey() {
  return ['api', '/api/v3/downloadclient', 'POST'] as const
}

export function getPostApiV3DownloadclientMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.downloadclient.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.downloadclient.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.downloadclient.post>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3DownloadclientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Downloadclient<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.downloadclient.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.downloadclient.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.downloadclient.post>[0]
            options?: Parameters<typeof client.api.v3.downloadclient.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3DownloadclientMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3DownloadclientIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.downloadclient>[0]>,
) {
  return ['api', '/api/v3/downloadclient/{id}', toValue(params)] as const
}

export function getApiV3DownloadclientIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.downloadclient>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3DownloadclientIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .downloadclient(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3DownloadclientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.downloadclient>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3DownloadclientIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3DownloadclientIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .downloadclient(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3DownloadclientIdMutationKey() {
  return ['api', '/api/v3/downloadclient/{id}', 'PUT'] as const
}

export function getPutApiV3DownloadclientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.downloadclient>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3DownloadclientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3DownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.downloadclient>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3DownloadclientIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV3DownloadclientIdMutationKey() {
  return ['api', '/api/v3/downloadclient/{id}', 'DELETE'] as const
}

export function getDeleteApiV3DownloadclientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.downloadclient>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3DownloadclientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .downloadclient(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3DownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.downloadclient>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3DownloadclientIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV3DownloadclientBulkMutationKey() {
  return ['api', '/api/v3/downloadclient/bulk', 'PUT'] as const
}

export function getPutApiV3DownloadclientBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.downloadclient.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3DownloadclientBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3DownloadclientBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.downloadclient.bulk.put>[0]
            options?: Parameters<typeof client.api.v3.downloadclient.bulk.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3DownloadclientBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3DownloadclientBulkMutationKey() {
  return ['api', '/api/v3/downloadclient/bulk', 'DELETE'] as const
}

export function getDeleteApiV3DownloadclientBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3DownloadclientBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3DownloadclientBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3DownloadclientBulkMutationOptions<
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

export function getApiV3DownloadclientSchemaQueryKey() {
  return ['api', '/api/v3/downloadclient/schema'] as const
}

export function getApiV3DownloadclientSchemaQueryOptions(
  options?: Parameters<typeof client.api.v3.downloadclient.schema.get>[0],
) {
  return {
    queryKey: getApiV3DownloadclientSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.downloadclient.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3DownloadclientSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3DownloadclientSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.downloadclient.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3DownloadclientSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.downloadclient.schema.get({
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

export function getPostApiV3DownloadclientTestMutationKey() {
  return ['api', '/api/v3/downloadclient/test', 'POST'] as const
}

export function getPostApiV3DownloadclientTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.downloadclient.test.post>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3DownloadclientTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3DownloadclientTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.downloadclient.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.downloadclient.test.post>[0]
            options?: Parameters<typeof client.api.v3.downloadclient.test.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3DownloadclientTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3DownloadclientTestallMutationKey() {
  return ['api', '/api/v3/downloadclient/testall', 'POST'] as const
}

export function getPostApiV3DownloadclientTestallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.downloadclient.testall.post>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3DownloadclientTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3DownloadclientTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.downloadclient.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v3.downloadclient.testall.post>[0]
            options?: Parameters<typeof client.api.v3.downloadclient.testall.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3DownloadclientTestallMutationOptions<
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

export function getPostApiV3DownloadclientActionNameMutationKey() {
  return ['api', '/api/v3/downloadclient/action/{name}', 'POST'] as const
}

export function getPostApiV3DownloadclientActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.downloadclient.action>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3DownloadclientActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient
        .action(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3DownloadclientActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.downloadclient.action>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3DownloadclientActionNameMutationOptions<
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

export function getApiV3ConfigDownloadclientQueryKey() {
  return ['api', '/api/v3/config/downloadclient'] as const
}

export function getApiV3ConfigDownloadclientQueryOptions(
  options?: Parameters<typeof client.api.v3.config.downloadclient.get>[0],
) {
  return {
    queryKey: getApiV3ConfigDownloadclientQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config.downloadclient.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigDownloadclient<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigDownloadclientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.downloadclient.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ConfigDownloadclientQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config.downloadclient.get({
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

export function getApiV3ConfigDownloadclientIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.downloadclient>[0]>,
) {
  return ['api', '/api/v3/config/downloadclient/{id}', toValue(params)] as const
}

export function getApiV3ConfigDownloadclientIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.downloadclient>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3ConfigDownloadclientIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config
        .downloadclient(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigDownloadclientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.downloadclient>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigDownloadclientIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3ConfigDownloadclientIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config
          .downloadclient(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3ConfigDownloadclientIdMutationKey() {
  return ['api', '/api/v3/config/downloadclient/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigDownloadclientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.downloadclient>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigDownloadclientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config
        .downloadclient(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigDownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.downloadclient>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigDownloadclientIdMutationOptions<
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

export function getApiV3EpisodeQueryKey(options?: Parameters<typeof client.api.v3.episode.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/episode', keyArgs] as const
}

export function getApiV3EpisodeQueryOptions(
  options?: Parameters<typeof client.api.v3.episode.get>[0],
) {
  return {
    queryKey: getApiV3EpisodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.episode.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Episode<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.episode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episode.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.episode.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.episode.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3EpisodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.episode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3EpisodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.episode.get({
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

export function getApiV3EpisodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.episode>[0]>,
) {
  return ['api', '/api/v3/episode/{id}', toValue(params)] as const
}

export function getApiV3EpisodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.episode>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.episode>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3EpisodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .episode(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3EpisodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.episode>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3EpisodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.episode>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3EpisodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .episode(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3EpisodeIdMutationKey() {
  return ['api', '/api/v3/episode/{id}', 'PUT'] as const
}

export function getPutApiV3EpisodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.episode>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.episode>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.episode>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3EpisodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.episode(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3EpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.episode>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.episode>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.episode>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3EpisodeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV3EpisodeMonitorMutationKey() {
  return ['api', '/api/v3/episode/monitor', 'PUT'] as const
}

export function getPutApiV3EpisodeMonitorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episode.monitor.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.episode.monitor.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.episode.monitor.put>[0]
      options?: Parameters<typeof client.api.v3.episode.monitor.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3EpisodeMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.episode.monitor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3EpisodeMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episode.monitor.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.episode.monitor.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.episode.monitor.put>[0]
            options?: Parameters<typeof client.api.v3.episode.monitor.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3EpisodeMonitorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3EpisodefileQueryKey(
  options?: Parameters<typeof client.api.v3.episodefile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/episodefile', keyArgs] as const
}

export function getApiV3EpisodefileQueryOptions(
  options?: Parameters<typeof client.api.v3.episodefile.get>[0],
) {
  return {
    queryKey: getApiV3EpisodefileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.episodefile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Episodefile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.episodefile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episodefile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.episodefile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.episodefile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3EpisodefileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.episodefile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3EpisodefileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.episodefile.get({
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

export function getApiV3EpisodefileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.episodefile>[0]>,
) {
  return ['api', '/api/v3/episodefile/{id}', toValue(params)] as const
}

export function getApiV3EpisodefileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.episodefile>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3EpisodefileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .episodefile(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3EpisodefileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.episodefile>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3EpisodefileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3EpisodefileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .episodefile(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3EpisodefileIdMutationKey() {
  return ['api', '/api/v3/episodefile/{id}', 'PUT'] as const
}

export function getPutApiV3EpisodefileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.episodefile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.episodefile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3EpisodefileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.episodefile(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3EpisodefileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.episodefile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.episodefile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3EpisodefileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3EpisodefileIdMutationKey() {
  return ['api', '/api/v3/episodefile/{id}', 'DELETE'] as const
}

export function getDeleteApiV3EpisodefileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.episodefile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.episodefile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3EpisodefileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.episodefile(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3EpisodefileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.episodefile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.episodefile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3EpisodefileIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV3EpisodefileEditorMutationKey() {
  return ['api', '/api/v3/episodefile/editor', 'PUT'] as const
}

export function getPutApiV3EpisodefileEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episodefile.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.episodefile.editor.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.episodefile.editor.put>[0]
      options?: Parameters<typeof client.api.v3.episodefile.editor.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3EpisodefileEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.episodefile.editor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3EpisodefileEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episodefile.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.episodefile.editor.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.episodefile.editor.put>[0]
            options?: Parameters<typeof client.api.v3.episodefile.editor.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3EpisodefileEditorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV3EpisodefileBulkMutationKey() {
  return ['api', '/api/v3/episodefile/bulk', 'PUT'] as const
}

export function getPutApiV3EpisodefileBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.episodefile.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.episodefile.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3EpisodefileBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.episodefile.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3EpisodefileBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.episodefile.bulk.put>[0]
            options?: Parameters<typeof client.api.v3.episodefile.bulk.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3EpisodefileBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3EpisodefileBulkMutationKey() {
  return ['api', '/api/v3/episodefile/bulk', 'DELETE'] as const
}

export function getDeleteApiV3EpisodefileBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.episodefile.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.episodefile.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3EpisodefileBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.episodefile.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3EpisodefileBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.episodefile.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.episodefile.bulk.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3EpisodefileBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3FilesystemQueryKey(
  options?: Parameters<typeof client.api.v3.filesystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/filesystem', keyArgs] as const
}

export function getApiV3FilesystemQueryOptions(
  options?: Parameters<typeof client.api.v3.filesystem.get>[0],
) {
  return {
    queryKey: getApiV3FilesystemQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.filesystem.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Filesystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.filesystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.filesystem.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.filesystem.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.filesystem.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3FilesystemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.filesystem.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3FilesystemQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.filesystem.get({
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

export function getApiV3FilesystemTypeQueryKey(
  options?: Parameters<typeof client.api.v3.filesystem.type.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/filesystem/type', keyArgs] as const
}

export function getApiV3FilesystemTypeQueryOptions(
  options?: Parameters<typeof client.api.v3.filesystem.type.get>[0],
) {
  return {
    queryKey: getApiV3FilesystemTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.filesystem.type.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3FilesystemType<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3FilesystemTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.filesystem.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3FilesystemTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.filesystem.type.get({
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

export function getApiV3FilesystemMediafilesQueryKey(
  options?: Parameters<typeof client.api.v3.filesystem.mediafiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/filesystem/mediafiles', keyArgs] as const
}

export function getApiV3FilesystemMediafilesQueryOptions(
  options?: Parameters<typeof client.api.v3.filesystem.mediafiles.get>[0],
) {
  return {
    queryKey: getApiV3FilesystemMediafilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.filesystem.mediafiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3FilesystemMediafiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3FilesystemMediafilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.filesystem.mediafiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3FilesystemMediafilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.filesystem.mediafiles.get({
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

export function getApiV3HealthQueryKey() {
  return ['api', '/api/v3/health'] as const
}

export function getApiV3HealthQueryOptions(
  options?: Parameters<typeof client.api.v3.health.get>[0],
) {
  return {
    queryKey: getApiV3HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Health<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.health.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.health.get({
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

export function getApiV3HistoryQueryKey(options?: Parameters<typeof client.api.v3.history.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/history', keyArgs] as const
}

export function getApiV3HistoryQueryOptions(
  options?: Parameters<typeof client.api.v3.history.get>[0],
) {
  return {
    queryKey: getApiV3HistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3History<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.history.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.history.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3HistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3HistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.history.get({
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

export function getApiV3HistorySinceQueryKey(
  options?: Parameters<typeof client.api.v3.history.since.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/history/since', keyArgs] as const
}

export function getApiV3HistorySinceQueryOptions(
  options?: Parameters<typeof client.api.v3.history.since.get>[0],
) {
  return {
    queryKey: getApiV3HistorySinceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.history.since.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3HistorySince<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.history.since.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.since.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.history.since.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.history.since.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3HistorySinceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.history.since.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3HistorySinceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.history.since.get({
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

export function getApiV3HistorySeriesQueryKey(
  options?: Parameters<typeof client.api.v3.history.series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/history/series', keyArgs] as const
}

export function getApiV3HistorySeriesQueryOptions(
  options?: Parameters<typeof client.api.v3.history.series.get>[0],
) {
  return {
    queryKey: getApiV3HistorySeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.history.series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3HistorySeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.history.series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.history.series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.history.series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3HistorySeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.history.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3HistorySeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.history.series.get({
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

export function getPostApiV3HistoryFailedIdMutationKey() {
  return ['api', '/api/v3/history/failed/{id}', 'POST'] as const
}

export function getPostApiV3HistoryFailedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.history.failed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.history.failed>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.history.failed>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3HistoryFailedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.history
        .failed(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3HistoryFailedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.history.failed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.history.failed>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.history.failed>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3HistoryFailedIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3ConfigHostQueryKey() {
  return ['api', '/api/v3/config/host'] as const
}

export function getApiV3ConfigHostQueryOptions(
  options?: Parameters<typeof client.api.v3.config.host.get>[0],
) {
  return {
    queryKey: getApiV3ConfigHostQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config.host.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigHost<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.host.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.host.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.host.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.host.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigHostQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.host.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ConfigHostQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config.host.get({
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

export function getApiV3ConfigHostIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.host>[0]>,
) {
  return ['api', '/api/v3/config/host/{id}', toValue(params)] as const
}

export function getApiV3ConfigHostIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.host>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.config.host>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3ConfigHostIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config
        .host(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigHostId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.host>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigHostIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.host>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3ConfigHostIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config
          .host(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3ConfigHostIdMutationKey() {
  return ['api', '/api/v3/config/host/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigHostIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.host>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigHostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config.host(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigHostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.host>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigHostIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ImportlistQueryKey() {
  return ['api', '/api/v3/importlist'] as const
}

export function getApiV3ImportlistQueryOptions(
  options?: Parameters<typeof client.api.v3.importlist.get>[0],
) {
  return {
    queryKey: getApiV3ImportlistQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.importlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Importlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.importlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlist.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ImportlistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.importlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ImportlistQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.importlist.get({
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

export function getPostApiV3ImportlistMutationKey() {
  return ['api', '/api/v3/importlist', 'POST'] as const
}

export function getPostApiV3ImportlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.importlist.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.importlist.post>[0]
      options?: Parameters<typeof client.api.v3.importlist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ImportlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Importlist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlist.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.importlist.post>[0]
            options?: Parameters<typeof client.api.v3.importlist.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ImportlistMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ImportlistIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlist>[0]>,
) {
  return ['api', '/api/v3/importlist/{id}', toValue(params)] as const
}

export function getApiV3ImportlistIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlist>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.importlist>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3ImportlistIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .importlist(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ImportlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlist>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ImportlistIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.importlist>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3ImportlistIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .importlist(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3ImportlistIdMutationKey() {
  return ['api', '/api/v3/importlist/{id}', 'PUT'] as const
}

export function getPutApiV3ImportlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlist>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ImportlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlist>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ImportlistIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3ImportlistIdMutationKey() {
  return ['api', '/api/v3/importlist/{id}', 'DELETE'] as const
}

export function getDeleteApiV3ImportlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlist>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3ImportlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3ImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlist>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3ImportlistIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV3ImportlistBulkMutationKey() {
  return ['api', '/api/v3/importlist/bulk', 'PUT'] as const
}

export function getPutApiV3ImportlistBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.importlist.bulk.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.importlist.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.importlist.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ImportlistBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ImportlistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlist.bulk.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.importlist.bulk.put>[0]
            options?: Parameters<typeof client.api.v3.importlist.bulk.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ImportlistBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3ImportlistBulkMutationKey() {
  return ['api', '/api/v3/importlist/bulk', 'DELETE'] as const
}

export function getDeleteApiV3ImportlistBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.importlist.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.importlist.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3ImportlistBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3ImportlistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlist.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.importlist.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.importlist.bulk.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3ImportlistBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ImportlistSchemaQueryKey() {
  return ['api', '/api/v3/importlist/schema'] as const
}

export function getApiV3ImportlistSchemaQueryOptions(
  options?: Parameters<typeof client.api.v3.importlist.schema.get>[0],
) {
  return {
    queryKey: getApiV3ImportlistSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.importlist.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ImportlistSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ImportlistSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.importlist.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ImportlistSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.importlist.schema.get({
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

export function getPostApiV3ImportlistTestMutationKey() {
  return ['api', '/api/v3/importlist/test', 'POST'] as const
}

export function getPostApiV3ImportlistTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.importlist.test.post>[0]
      options?: Parameters<typeof client.api.v3.importlist.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ImportlistTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3ImportlistTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlist.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.importlist.test.post>[0]
            options?: Parameters<typeof client.api.v3.importlist.test.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ImportlistTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3ImportlistTestallMutationKey() {
  return ['api', '/api/v3/importlist/testall', 'POST'] as const
}

export function getPostApiV3ImportlistTestallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlist.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.importlist.testall.post>[0]
      options?: Parameters<typeof client.api.v3.importlist.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ImportlistTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3ImportlistTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlist.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlist.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v3.importlist.testall.post>[0]
            options?: Parameters<typeof client.api.v3.importlist.testall.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ImportlistTestallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3ImportlistActionNameMutationKey() {
  return ['api', '/api/v3/importlist/action/{name}', 'POST'] as const
}

export function getPostApiV3ImportlistActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlist.action>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ImportlistActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist
        .action(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3ImportlistActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlist.action>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ImportlistActionNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3ConfigImportlistQueryKey() {
  return ['api', '/api/v3/config/importlist'] as const
}

export function getApiV3ConfigImportlistQueryOptions(
  options?: Parameters<typeof client.api.v3.config.importlist.get>[0],
) {
  return {
    queryKey: getApiV3ConfigImportlistQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config.importlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigImportlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigImportlistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.importlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ConfigImportlistQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config.importlist.get({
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

export function getApiV3ConfigImportlistIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.importlist>[0]>,
) {
  return ['api', '/api/v3/config/importlist/{id}', toValue(params)] as const
}

export function getApiV3ConfigImportlistIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.importlist>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3ConfigImportlistIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config
        .importlist(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigImportlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.importlist>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigImportlistIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3ConfigImportlistIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config
          .importlist(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3ConfigImportlistIdMutationKey() {
  return ['api', '/api/v3/config/importlist/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigImportlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.importlist>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigImportlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config
        .importlist(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.importlist>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigImportlistIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3ImportlistexclusionQueryKey() {
  return ['api', '/api/v3/importlistexclusion'] as const
}

export function getApiV3ImportlistexclusionQueryOptions(
  options?: Parameters<typeof client.api.v3.importlistexclusion.get>[0],
) {
  return {
    queryKey: getApiV3ImportlistexclusionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.importlistexclusion.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Importlistexclusion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlistexclusion.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlistexclusion.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ImportlistexclusionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.importlistexclusion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ImportlistexclusionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.importlistexclusion.get({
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

export function getPostApiV3ImportlistexclusionMutationKey() {
  return ['api', '/api/v3/importlistexclusion', 'POST'] as const
}

export function getPostApiV3ImportlistexclusionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlistexclusion.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.importlistexclusion.post>[0]
      options?: Parameters<typeof client.api.v3.importlistexclusion.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ImportlistexclusionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlistexclusion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Importlistexclusion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlistexclusion.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.importlistexclusion.post>[0]
            options?: Parameters<typeof client.api.v3.importlistexclusion.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ImportlistexclusionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ImportlistexclusionPagedQueryKey(
  options?: Parameters<typeof client.api.v3.importlistexclusion.paged.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/importlistexclusion/paged', keyArgs] as const
}

export function getApiV3ImportlistexclusionPagedQueryOptions(
  options?: Parameters<typeof client.api.v3.importlistexclusion.paged.get>[0],
) {
  return {
    queryKey: getApiV3ImportlistexclusionPagedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.importlistexclusion.paged.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ImportlistexclusionPaged<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.paged.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.paged.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlistexclusion.paged.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlistexclusion.paged.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ImportlistexclusionPagedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.importlistexclusion.paged.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ImportlistexclusionPagedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.importlistexclusion.paged.get({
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

export function getApiV3ImportlistexclusionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlistexclusion>[0]>,
) {
  return ['api', '/api/v3/importlistexclusion/{id}', toValue(params)] as const
}

export function getApiV3ImportlistexclusionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlistexclusion>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3ImportlistexclusionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .importlistexclusion(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ImportlistexclusionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlistexclusion>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ImportlistexclusionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3ImportlistexclusionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .importlistexclusion(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3ImportlistexclusionIdMutationKey() {
  return ['api', '/api/v3/importlistexclusion/{id}', 'PUT'] as const
}

export function getPutApiV3ImportlistexclusionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlistexclusion>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ImportlistexclusionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .importlistexclusion(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ImportlistexclusionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlistexclusion>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ImportlistexclusionIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV3ImportlistexclusionIdMutationKey() {
  return ['api', '/api/v3/importlistexclusion/{id}', 'DELETE'] as const
}

export function getDeleteApiV3ImportlistexclusionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlistexclusion>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3ImportlistexclusionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .importlistexclusion(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3ImportlistexclusionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.importlistexclusion>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3ImportlistexclusionIdMutationOptions<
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

export function getDeleteApiV3ImportlistexclusionBulkMutationKey() {
  return ['api', '/api/v3/importlistexclusion/bulk', 'DELETE'] as const
}

export function getDeleteApiV3ImportlistexclusionBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlistexclusion.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.importlistexclusion.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.importlistexclusion.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3ImportlistexclusionBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlistexclusion.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3ImportlistexclusionBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.importlistexclusion.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.importlistexclusion.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.importlistexclusion.bulk.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3ImportlistexclusionBulkMutationOptions<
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

export function getApiV3IndexerQueryKey() {
  return ['api', '/api/v3/indexer'] as const
}

export function getApiV3IndexerQueryOptions(
  options?: Parameters<typeof client.api.v3.indexer.get>[0],
) {
  return {
    queryKey: getApiV3IndexerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.indexer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Indexer<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.indexer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.indexer.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.indexer.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3IndexerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.indexer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3IndexerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.indexer.get({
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

export function getPostApiV3IndexerMutationKey() {
  return ['api', '/api/v3/indexer', 'POST'] as const
}

export function getPostApiV3IndexerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.indexer.post>[0]
      options?: Parameters<typeof client.api.v3.indexer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3IndexerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Indexer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.indexer.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.indexer.post>[0]
            options?: Parameters<typeof client.api.v3.indexer.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3IndexerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3IndexerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.indexer>[0]>,
) {
  return ['api', '/api/v3/indexer/{id}', toValue(params)] as const
}

export function getApiV3IndexerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.indexer>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.indexer>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3IndexerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .indexer(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3IndexerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.indexer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3IndexerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.indexer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3IndexerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .indexer(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3IndexerIdMutationKey() {
  return ['api', '/api/v3/indexer/{id}', 'PUT'] as const
}

export function getPutApiV3IndexerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.indexer>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3IndexerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3IndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.indexer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3IndexerIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3IndexerIdMutationKey() {
  return ['api', '/api/v3/indexer/{id}', 'DELETE'] as const
}

export function getDeleteApiV3IndexerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.indexer>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3IndexerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3IndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.indexer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3IndexerIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV3IndexerBulkMutationKey() {
  return ['api', '/api/v3/indexer/bulk', 'PUT'] as const
}

export function getPutApiV3IndexerBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.indexer.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.indexer.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3IndexerBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3IndexerBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.indexer.bulk.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.indexer.bulk.put>[0]
            options?: Parameters<typeof client.api.v3.indexer.bulk.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3IndexerBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3IndexerBulkMutationKey() {
  return ['api', '/api/v3/indexer/bulk', 'DELETE'] as const
}

export function getDeleteApiV3IndexerBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.indexer.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.indexer.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3IndexerBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3IndexerBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.indexer.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.indexer.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.indexer.bulk.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3IndexerBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3IndexerSchemaQueryKey() {
  return ['api', '/api/v3/indexer/schema'] as const
}

export function getApiV3IndexerSchemaQueryOptions(
  options?: Parameters<typeof client.api.v3.indexer.schema.get>[0],
) {
  return {
    queryKey: getApiV3IndexerSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.indexer.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3IndexerSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3IndexerSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.indexer.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3IndexerSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.indexer.schema.get({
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

export function getPostApiV3IndexerTestMutationKey() {
  return ['api', '/api/v3/indexer/test', 'POST'] as const
}

export function getPostApiV3IndexerTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.indexer.test.post>[0]
      options?: Parameters<typeof client.api.v3.indexer.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3IndexerTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3IndexerTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.indexer.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.indexer.test.post>[0]
            options?: Parameters<typeof client.api.v3.indexer.test.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3IndexerTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3IndexerTestallMutationKey() {
  return ['api', '/api/v3/indexer/testall', 'POST'] as const
}

export function getPostApiV3IndexerTestallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.indexer.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.indexer.testall.post>[0]
      options?: Parameters<typeof client.api.v3.indexer.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3IndexerTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3IndexerTestall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.indexer.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v3.indexer.testall.post>[0]
            options?: Parameters<typeof client.api.v3.indexer.testall.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3IndexerTestallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3IndexerActionNameMutationKey() {
  return ['api', '/api/v3/indexer/action/{name}', 'POST'] as const
}

export function getPostApiV3IndexerActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.indexer.action>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3IndexerActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer
        .action(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3IndexerActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.indexer.action>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3IndexerActionNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3ConfigIndexerQueryKey() {
  return ['api', '/api/v3/config/indexer'] as const
}

export function getApiV3ConfigIndexerQueryOptions(
  options?: Parameters<typeof client.api.v3.config.indexer.get>[0],
) {
  return {
    queryKey: getApiV3ConfigIndexerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config.indexer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigIndexer<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigIndexerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.indexer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ConfigIndexerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config.indexer.get({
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

export function getApiV3ConfigIndexerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.indexer>[0]>,
) {
  return ['api', '/api/v3/config/indexer/{id}', toValue(params)] as const
}

export function getApiV3ConfigIndexerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.indexer>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3ConfigIndexerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config
        .indexer(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigIndexerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.indexer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigIndexerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3ConfigIndexerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config
          .indexer(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3ConfigIndexerIdMutationKey() {
  return ['api', '/api/v3/config/indexer/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigIndexerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.indexer>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigIndexerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config.indexer(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigIndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.indexer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigIndexerIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3IndexerflagQueryKey() {
  return ['api', '/api/v3/indexerflag'] as const
}

export function getApiV3IndexerflagQueryOptions(
  options?: Parameters<typeof client.api.v3.indexerflag.get>[0],
) {
  return {
    queryKey: getApiV3IndexerflagQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.indexerflag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Indexerflag<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3IndexerflagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.indexerflag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3IndexerflagQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.indexerflag.get({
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

export function getApiV3LanguageQueryKey() {
  return ['api', '/api/v3/language'] as const
}

export function getApiV3LanguageQueryOptions(
  options?: Parameters<typeof client.api.v3.language.get>[0],
) {
  return {
    queryKey: getApiV3LanguageQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.language.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Language<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.language.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.language.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.language.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.language.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3LanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.language.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3LanguageQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.language.get({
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

export function getApiV3LanguageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.language>[0]>,
) {
  return ['api', '/api/v3/language/{id}', toValue(params)] as const
}

export function getApiV3LanguageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.language>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.language>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3LanguageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .language(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3LanguageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.language>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3LanguageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.language>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3LanguageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .language(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3LanguageprofileQueryKey() {
  return ['api', '/api/v3/languageprofile'] as const
}

export function getApiV3LanguageprofileQueryOptions(
  options?: Parameters<typeof client.api.v3.languageprofile.get>[0],
) {
  return {
    queryKey: getApiV3LanguageprofileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.languageprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Languageprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.languageprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.languageprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.languageprofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.languageprofile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3LanguageprofileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.languageprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3LanguageprofileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.languageprofile.get({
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

export function getPostApiV3LanguageprofileMutationKey() {
  return ['api', '/api/v3/languageprofile', 'POST'] as const
}

export function getPostApiV3LanguageprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.languageprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.languageprofile.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.languageprofile.post>[0]
      options?: Parameters<typeof client.api.v3.languageprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3LanguageprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.languageprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Languageprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.languageprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.languageprofile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.languageprofile.post>[0]
            options?: Parameters<typeof client.api.v3.languageprofile.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3LanguageprofileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3LanguageprofileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.languageprofile>[0]>,
) {
  return ['api', '/api/v3/languageprofile/{id}', toValue(params)] as const
}

export function getApiV3LanguageprofileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.languageprofile>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3LanguageprofileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .languageprofile(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3LanguageprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.languageprofile>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3LanguageprofileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3LanguageprofileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .languageprofile(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3LanguageprofileIdMutationKey() {
  return ['api', '/api/v3/languageprofile/{id}', 'PUT'] as const
}

export function getPutApiV3LanguageprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.languageprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.languageprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3LanguageprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .languageprofile(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3LanguageprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.languageprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.languageprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3LanguageprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV3LanguageprofileIdMutationKey() {
  return ['api', '/api/v3/languageprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV3LanguageprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.languageprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3LanguageprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .languageprofile(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3LanguageprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.languageprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3LanguageprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3LanguageprofileSchemaQueryKey() {
  return ['api', '/api/v3/languageprofile/schema'] as const
}

export function getApiV3LanguageprofileSchemaQueryOptions(
  options?: Parameters<typeof client.api.v3.languageprofile.schema.get>[0],
) {
  return {
    queryKey: getApiV3LanguageprofileSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.languageprofile.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3LanguageprofileSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.languageprofile.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.languageprofile.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.languageprofile.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.languageprofile.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3LanguageprofileSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.languageprofile.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3LanguageprofileSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.languageprofile.schema.get({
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

export function getApiV3LocalizationQueryKey() {
  return ['api', '/api/v3/localization'] as const
}

export function getApiV3LocalizationQueryOptions(
  options?: Parameters<typeof client.api.v3.localization.get>[0],
) {
  return {
    queryKey: getApiV3LocalizationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.localization.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Localization<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.localization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.localization.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.localization.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.localization.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3LocalizationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.localization.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3LocalizationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.localization.get({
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

export function getApiV3LocalizationLanguageQueryKey() {
  return ['api', '/api/v3/localization/language'] as const
}

export function getApiV3LocalizationLanguageQueryOptions(
  options?: Parameters<typeof client.api.v3.localization.language.get>[0],
) {
  return {
    queryKey: getApiV3LocalizationLanguageQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.localization.language.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3LocalizationLanguage<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.localization.language.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.localization.language.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.localization.language.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.localization.language.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3LocalizationLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.localization.language.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3LocalizationLanguageQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.localization.language.get({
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

export function getApiV3LocalizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.localization>[0]>,
) {
  return ['api', '/api/v3/localization/{id}', toValue(params)] as const
}

export function getApiV3LocalizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.localization>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.localization>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3LocalizationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .localization(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3LocalizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.localization>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.localization>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.localization>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.localization>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.localization>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3LocalizationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.localization>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3LocalizationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .localization(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3LogQueryKey(options?: Parameters<typeof client.api.v3.log.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/log', keyArgs] as const
}

export function getApiV3LogQueryOptions(options?: Parameters<typeof client.api.v3.log.get>[0]) {
  return {
    queryKey: getApiV3LogQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Log<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.log.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.log.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3LogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.log.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3LogQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.log.get({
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

export function getApiV3LogFileQueryKey() {
  return ['api', '/api/v3/log/file'] as const
}

export function getApiV3LogFileQueryOptions(
  options?: Parameters<typeof client.api.v3.log.file.get>[0],
) {
  return {
    queryKey: getApiV3LogFileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.log.file.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3LogFile<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.log.file.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.file.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.log.file.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.log.file.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3LogFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.log.file.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3LogFileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.log.file.get({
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

export function getApiV3LogFileFilenameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.log.file>[0]>,
) {
  return ['api', '/api/v3/log/file/{filename}', toValue(params)] as const
}

export function getApiV3LogFileFilenameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.log.file>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.log.file>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3LogFileFilenameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.log
        .file(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3LogFileFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.log.file>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3LogFileFilenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.log.file>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3LogFileFilenameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.log
          .file(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3ManualimportQueryKey(
  options?: Parameters<typeof client.api.v3.manualimport.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/manualimport', keyArgs] as const
}

export function getApiV3ManualimportQueryOptions(
  options?: Parameters<typeof client.api.v3.manualimport.get>[0],
) {
  return {
    queryKey: getApiV3ManualimportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.manualimport.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Manualimport<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.manualimport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.manualimport.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.manualimport.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.manualimport.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ManualimportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.manualimport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ManualimportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.manualimport.get({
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

export function getPostApiV3ManualimportMutationKey() {
  return ['api', '/api/v3/manualimport', 'POST'] as const
}

export function getPostApiV3ManualimportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.manualimport.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.manualimport.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.manualimport.post>[0]
      options?: Parameters<typeof client.api.v3.manualimport.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ManualimportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.manualimport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Manualimport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.manualimport.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.manualimport.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.manualimport.post>[0]
            options?: Parameters<typeof client.api.v3.manualimport.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ManualimportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3MediacoverSeriesIdFilenameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.mediacover>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.mediacover>>[0]>,
) {
  return [
    'api',
    '/api/v3/mediacover/{seriesId}/{filename}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV3MediacoverSeriesIdFilenameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.mediacover>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.mediacover>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3MediacoverSeriesIdFilenameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .mediacover(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3MediacoverSeriesIdFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.mediacover>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.mediacover>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3MediacoverSeriesIdFilenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3MediacoverSeriesIdFilenameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .mediacover(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3ConfigMediamanagementQueryKey() {
  return ['api', '/api/v3/config/mediamanagement'] as const
}

export function getApiV3ConfigMediamanagementQueryOptions(
  options?: Parameters<typeof client.api.v3.config.mediamanagement.get>[0],
) {
  return {
    queryKey: getApiV3ConfigMediamanagementQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config.mediamanagement.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigMediamanagement<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigMediamanagementQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.mediamanagement.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ConfigMediamanagementQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config.mediamanagement.get({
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

export function getApiV3ConfigMediamanagementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.mediamanagement>[0]>,
) {
  return ['api', '/api/v3/config/mediamanagement/{id}', toValue(params)] as const
}

export function getApiV3ConfigMediamanagementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.mediamanagement>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3ConfigMediamanagementIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config
        .mediamanagement(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigMediamanagementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.mediamanagement>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigMediamanagementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3ConfigMediamanagementIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config
          .mediamanagement(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3ConfigMediamanagementIdMutationKey() {
  return ['api', '/api/v3/config/mediamanagement/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigMediamanagementIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.mediamanagement>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigMediamanagementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config
        .mediamanagement(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigMediamanagementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.mediamanagement>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigMediamanagementIdMutationOptions<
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

export function getApiV3MetadataQueryKey() {
  return ['api', '/api/v3/metadata'] as const
}

export function getApiV3MetadataQueryOptions(
  options?: Parameters<typeof client.api.v3.metadata.get>[0],
) {
  return {
    queryKey: getApiV3MetadataQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Metadata<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.metadata.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.metadata.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3MetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3MetadataQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.metadata.get({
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

export function getPostApiV3MetadataMutationKey() {
  return ['api', '/api/v3/metadata', 'POST'] as const
}

export function getPostApiV3MetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.metadata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.metadata.post>[0]
      options?: Parameters<typeof client.api.v3.metadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3MetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Metadata<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.metadata.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.metadata.post>[0]
            options?: Parameters<typeof client.api.v3.metadata.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3MetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3MetadataIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.metadata>[0]>,
) {
  return ['api', '/api/v3/metadata/{id}', toValue(params)] as const
}

export function getApiV3MetadataIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.metadata>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.metadata>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3MetadataIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .metadata(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3MetadataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.metadata>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3MetadataIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.metadata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3MetadataIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .metadata(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3MetadataIdMutationKey() {
  return ['api', '/api/v3/metadata/{id}', 'PUT'] as const
}

export function getPutApiV3MetadataIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.metadata>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3MetadataIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.metadata(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3MetadataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.metadata>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3MetadataIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3MetadataIdMutationKey() {
  return ['api', '/api/v3/metadata/{id}', 'DELETE'] as const
}

export function getDeleteApiV3MetadataIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.metadata>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3MetadataIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.metadata(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3MetadataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.metadata>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3MetadataIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3MetadataSchemaQueryKey() {
  return ['api', '/api/v3/metadata/schema'] as const
}

export function getApiV3MetadataSchemaQueryOptions(
  options?: Parameters<typeof client.api.v3.metadata.schema.get>[0],
) {
  return {
    queryKey: getApiV3MetadataSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.metadata.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3MetadataSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3MetadataSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.metadata.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3MetadataSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.metadata.schema.get({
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

export function getPostApiV3MetadataTestMutationKey() {
  return ['api', '/api/v3/metadata/test', 'POST'] as const
}

export function getPostApiV3MetadataTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.metadata.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.metadata.test.post>[0]
      options?: Parameters<typeof client.api.v3.metadata.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3MetadataTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.metadata.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3MetadataTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.metadata.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.metadata.test.post>[0]
            options?: Parameters<typeof client.api.v3.metadata.test.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3MetadataTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3MetadataTestallMutationKey() {
  return ['api', '/api/v3/metadata/testall', 'POST'] as const
}

export function getPostApiV3MetadataTestallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.metadata.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.metadata.testall.post>[0]
      options?: Parameters<typeof client.api.v3.metadata.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3MetadataTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.metadata.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3MetadataTestall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.metadata.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v3.metadata.testall.post>[0]
            options?: Parameters<typeof client.api.v3.metadata.testall.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3MetadataTestallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3MetadataActionNameMutationKey() {
  return ['api', '/api/v3/metadata/action/{name}', 'POST'] as const
}

export function getPostApiV3MetadataActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.metadata.action>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3MetadataActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.metadata
        .action(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3MetadataActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.metadata.action>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3MetadataActionNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3WantedMissingQueryKey(
  options?: Parameters<typeof client.api.v3.wanted.missing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/wanted/missing', keyArgs] as const
}

export function getApiV3WantedMissingQueryOptions(
  options?: Parameters<typeof client.api.v3.wanted.missing.get>[0],
) {
  return {
    queryKey: getApiV3WantedMissingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.wanted.missing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3WantedMissing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3WantedMissingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.wanted.missing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3WantedMissingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.wanted.missing.get({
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

export function getApiV3WantedMissingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.wanted.missing>[0]>,
) {
  return ['api', '/api/v3/wanted/missing/{id}', toValue(params)] as const
}

export function getApiV3WantedMissingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.wanted.missing>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.wanted.missing>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3WantedMissingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.wanted
        .missing(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3WantedMissingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.missing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.missing>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.wanted.missing>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.missing>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.missing>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3WantedMissingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.wanted.missing>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3WantedMissingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.wanted
          .missing(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3ConfigNamingQueryKey() {
  return ['api', '/api/v3/config/naming'] as const
}

export function getApiV3ConfigNamingQueryOptions(
  options?: Parameters<typeof client.api.v3.config.naming.get>[0],
) {
  return {
    queryKey: getApiV3ConfigNamingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config.naming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigNaming<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.naming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.naming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.naming.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.naming.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigNamingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.naming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ConfigNamingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config.naming.get({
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

export function getApiV3ConfigNamingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.naming>[0]>,
) {
  return ['api', '/api/v3/config/naming/{id}', toValue(params)] as const
}

export function getApiV3ConfigNamingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.naming>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3ConfigNamingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config
        .naming(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigNamingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.naming>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigNamingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3ConfigNamingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config
          .naming(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3ConfigNamingIdMutationKey() {
  return ['api', '/api/v3/config/naming/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigNamingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.naming>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigNamingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config.naming(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigNamingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.naming>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigNamingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ConfigNamingExamplesQueryKey(
  options?: Parameters<typeof client.api.v3.config.naming.examples.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/config/naming/examples', keyArgs] as const
}

export function getApiV3ConfigNamingExamplesQueryOptions(
  options?: Parameters<typeof client.api.v3.config.naming.examples.get>[0],
) {
  return {
    queryKey: getApiV3ConfigNamingExamplesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config.naming.examples.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigNamingExamples<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigNamingExamplesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.naming.examples.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ConfigNamingExamplesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config.naming.examples.get({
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

export function getApiV3NotificationQueryKey() {
  return ['api', '/api/v3/notification'] as const
}

export function getApiV3NotificationQueryOptions(
  options?: Parameters<typeof client.api.v3.notification.get>[0],
) {
  return {
    queryKey: getApiV3NotificationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.notification.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Notification<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.notification.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.notification.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.notification.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3NotificationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.notification.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3NotificationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.notification.get({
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

export function getPostApiV3NotificationMutationKey() {
  return ['api', '/api/v3/notification', 'POST'] as const
}

export function getPostApiV3NotificationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.notification.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.notification.post>[0]
      options?: Parameters<typeof client.api.v3.notification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3NotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.notification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Notification<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.notification.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.notification.post>[0]
            options?: Parameters<typeof client.api.v3.notification.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3NotificationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3NotificationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.notification>[0]>,
) {
  return ['api', '/api/v3/notification/{id}', toValue(params)] as const
}

export function getApiV3NotificationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.notification>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.notification>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3NotificationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .notification(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3NotificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.notification>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3NotificationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.notification>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3NotificationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .notification(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3NotificationIdMutationKey() {
  return ['api', '/api/v3/notification/{id}', 'PUT'] as const
}

export function getPutApiV3NotificationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.notification>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3NotificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.notification(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3NotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.notification>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3NotificationIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3NotificationIdMutationKey() {
  return ['api', '/api/v3/notification/{id}', 'DELETE'] as const
}

export function getDeleteApiV3NotificationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.notification>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3NotificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .notification(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3NotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.notification>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3NotificationIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3NotificationSchemaQueryKey() {
  return ['api', '/api/v3/notification/schema'] as const
}

export function getApiV3NotificationSchemaQueryOptions(
  options?: Parameters<typeof client.api.v3.notification.schema.get>[0],
) {
  return {
    queryKey: getApiV3NotificationSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.notification.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3NotificationSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3NotificationSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.notification.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3NotificationSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.notification.schema.get({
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

export function getPostApiV3NotificationTestMutationKey() {
  return ['api', '/api/v3/notification/test', 'POST'] as const
}

export function getPostApiV3NotificationTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.notification.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.notification.test.post>[0]
      options?: Parameters<typeof client.api.v3.notification.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3NotificationTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.notification.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3NotificationTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.notification.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.notification.test.post>[0]
            options?: Parameters<typeof client.api.v3.notification.test.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3NotificationTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3NotificationTestallMutationKey() {
  return ['api', '/api/v3/notification/testall', 'POST'] as const
}

export function getPostApiV3NotificationTestallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.notification.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.notification.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.notification.testall.post>[0]
      options?: Parameters<typeof client.api.v3.notification.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3NotificationTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.notification.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3NotificationTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.notification.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.notification.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v3.notification.testall.post>[0]
            options?: Parameters<typeof client.api.v3.notification.testall.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3NotificationTestallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3NotificationActionNameMutationKey() {
  return ['api', '/api/v3/notification/action/{name}', 'POST'] as const
}

export function getPostApiV3NotificationActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.notification.action>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.notification.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3NotificationActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.notification
        .action(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3NotificationActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.notification.action>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.notification.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3NotificationActionNameMutationOptions<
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

export function getApiV3ParseQueryKey(options?: Parameters<typeof client.api.v3.parse.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/parse', keyArgs] as const
}

export function getApiV3ParseQueryOptions(options?: Parameters<typeof client.api.v3.parse.get>[0]) {
  return {
    queryKey: getApiV3ParseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.parse.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Parse<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.parse.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.parse.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.parse.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.parse.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3ParseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.parse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ParseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.parse.get({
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

export function getPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getPingQueryOptions(options?: Parameters<typeof client.ping.get>[0]) {
  return {
    queryKey: getPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
          ReturnType<typeof getPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ping.get({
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

export function getHeadPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getHeadPingQueryOptions(options?: Parameters<typeof client.ping.head>[0]) {
  return {
    queryKey: getHeadPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ping.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeadPing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
          ReturnType<typeof getHeadPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeadPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ping.head({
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

export function getApiV3QualitydefinitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.qualitydefinition>[0]>,
) {
  return ['api', '/api/v3/qualitydefinition/{id}', toValue(params)] as const
}

export function getApiV3QualitydefinitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.qualitydefinition>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3QualitydefinitionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .qualitydefinition(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3QualitydefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.qualitydefinition>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3QualitydefinitionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3QualitydefinitionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .qualitydefinition(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3QualitydefinitionIdMutationKey() {
  return ['api', '/api/v3/qualitydefinition/{id}', 'PUT'] as const
}

export function getPutApiV3QualitydefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.qualitydefinition>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3QualitydefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .qualitydefinition(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3QualitydefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.qualitydefinition>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3QualitydefinitionIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3QualitydefinitionQueryKey() {
  return ['api', '/api/v3/qualitydefinition'] as const
}

export function getApiV3QualitydefinitionQueryOptions(
  options?: Parameters<typeof client.api.v3.qualitydefinition.get>[0],
) {
  return {
    queryKey: getApiV3QualitydefinitionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.qualitydefinition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Qualitydefinition<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3QualitydefinitionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.qualitydefinition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3QualitydefinitionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.qualitydefinition.get({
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

export function getPutApiV3QualitydefinitionUpdateMutationKey() {
  return ['api', '/api/v3/qualitydefinition/update', 'PUT'] as const
}

export function getPutApiV3QualitydefinitionUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.update.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.qualitydefinition.update.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.qualitydefinition.update.put>[0]
      options?: Parameters<typeof client.api.v3.qualitydefinition.update.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3QualitydefinitionUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.qualitydefinition.update.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3QualitydefinitionUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.update.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.qualitydefinition.update.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.qualitydefinition.update.put>[0]
            options?: Parameters<typeof client.api.v3.qualitydefinition.update.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3QualitydefinitionUpdateMutationOptions<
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

export function getApiV3QualitydefinitionLimitsQueryKey() {
  return ['api', '/api/v3/qualitydefinition/limits'] as const
}

export function getApiV3QualitydefinitionLimitsQueryOptions(
  options?: Parameters<typeof client.api.v3.qualitydefinition.limits.get>[0],
) {
  return {
    queryKey: getApiV3QualitydefinitionLimitsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.qualitydefinition.limits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3QualitydefinitionLimits<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3QualitydefinitionLimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.qualitydefinition.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3QualitydefinitionLimitsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.qualitydefinition.limits.get({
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

export function getApiV3QualityprofileQueryKey() {
  return ['api', '/api/v3/qualityprofile'] as const
}

export function getApiV3QualityprofileQueryOptions(
  options?: Parameters<typeof client.api.v3.qualityprofile.get>[0],
) {
  return {
    queryKey: getApiV3QualityprofileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.qualityprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Qualityprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3QualityprofileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.qualityprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3QualityprofileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.qualityprofile.get({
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

export function getPostApiV3QualityprofileMutationKey() {
  return ['api', '/api/v3/qualityprofile', 'POST'] as const
}

export function getPostApiV3QualityprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualityprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.qualityprofile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.qualityprofile.post>[0]
      options?: Parameters<typeof client.api.v3.qualityprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3QualityprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.qualityprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Qualityprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualityprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.qualityprofile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.qualityprofile.post>[0]
            options?: Parameters<typeof client.api.v3.qualityprofile.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3QualityprofileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3QualityprofileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.qualityprofile>[0]>,
) {
  return ['api', '/api/v3/qualityprofile/{id}', toValue(params)] as const
}

export function getApiV3QualityprofileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.qualityprofile>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3QualityprofileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .qualityprofile(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3QualityprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.qualityprofile>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3QualityprofileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3QualityprofileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .qualityprofile(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3QualityprofileIdMutationKey() {
  return ['api', '/api/v3/qualityprofile/{id}', 'PUT'] as const
}

export function getPutApiV3QualityprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.qualityprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3QualityprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.qualityprofile(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3QualityprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.qualityprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3QualityprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV3QualityprofileIdMutationKey() {
  return ['api', '/api/v3/qualityprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV3QualityprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.qualityprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3QualityprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .qualityprofile(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3QualityprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.qualityprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3QualityprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3QualityprofileSchemaQueryKey() {
  return ['api', '/api/v3/qualityprofile/schema'] as const
}

export function getApiV3QualityprofileSchemaQueryOptions(
  options?: Parameters<typeof client.api.v3.qualityprofile.schema.get>[0],
) {
  return {
    queryKey: getApiV3QualityprofileSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.qualityprofile.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3QualityprofileSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3QualityprofileSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.qualityprofile.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3QualityprofileSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.qualityprofile.schema.get({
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

export function getDeleteApiV3QueueIdMutationKey() {
  return ['api', '/api/v3/queue/{id}', 'DELETE'] as const
}

export function getDeleteApiV3QueueIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.queue>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.queue>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.queue>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3QueueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.queue(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3QueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.queue>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.queue>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.queue>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3QueueIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3QueueBulkMutationKey() {
  return ['api', '/api/v3/queue/bulk', 'DELETE'] as const
}

export function getDeleteApiV3QueueBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.queue.bulk.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.queue.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.queue.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3QueueBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.queue.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3QueueBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.queue.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.queue.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.queue.bulk.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3QueueBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3QueueQueryKey(options?: Parameters<typeof client.api.v3.queue.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/queue', keyArgs] as const
}

export function getApiV3QueueQueryOptions(options?: Parameters<typeof client.api.v3.queue.get>[0]) {
  return {
    queryKey: getApiV3QueueQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.queue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Queue<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.queue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.queue.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.queue.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3QueueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.queue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3QueueQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.queue.get({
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

export function getPostApiV3QueueGrabIdMutationKey() {
  return ['api', '/api/v3/queue/grab/{id}', 'POST'] as const
}

export function getPostApiV3QueueGrabIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.queue.grab>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.queue.grab>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.queue.grab>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3QueueGrabIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.queue.grab(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3QueueGrabId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.queue.grab>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.queue.grab>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.queue.grab>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3QueueGrabIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3QueueGrabBulkMutationKey() {
  return ['api', '/api/v3/queue/grab/bulk', 'POST'] as const
}

export function getPostApiV3QueueGrabBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.grab.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.queue.grab.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.queue.grab.bulk.post>[0]
      options?: Parameters<typeof client.api.v3.queue.grab.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3QueueGrabBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.queue.grab.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3QueueGrabBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.grab.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.queue.grab.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.queue.grab.bulk.post>[0]
            options?: Parameters<typeof client.api.v3.queue.grab.bulk.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3QueueGrabBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3QueueDetailsQueryKey(
  options?: Parameters<typeof client.api.v3.queue.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/queue/details', keyArgs] as const
}

export function getApiV3QueueDetailsQueryOptions(
  options?: Parameters<typeof client.api.v3.queue.details.get>[0],
) {
  return {
    queryKey: getApiV3QueueDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.queue.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3QueueDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.queue.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.queue.details.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.queue.details.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3QueueDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.queue.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3QueueDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.queue.details.get({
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

export function getApiV3QueueStatusQueryKey() {
  return ['api', '/api/v3/queue/status'] as const
}

export function getApiV3QueueStatusQueryOptions(
  options?: Parameters<typeof client.api.v3.queue.status.get>[0],
) {
  return {
    queryKey: getApiV3QueueStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.queue.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3QueueStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.queue.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.queue.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.queue.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3QueueStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.queue.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3QueueStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.queue.status.get({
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

export function getApiV3ReleaseQueryKey(options?: Parameters<typeof client.api.v3.release.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/release', keyArgs] as const
}

export function getApiV3ReleaseQueryOptions(
  options?: Parameters<typeof client.api.v3.release.get>[0],
) {
  return {
    queryKey: getApiV3ReleaseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.release.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Release<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.release.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.release.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.release.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3ReleaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.release.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ReleaseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.release.get({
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

export function getPostApiV3ReleaseMutationKey() {
  return ['api', '/api/v3/release', 'POST'] as const
}

export function getPostApiV3ReleaseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.release.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.release.post>[0]
      options?: Parameters<typeof client.api.v3.release.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ReleaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.release.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Release<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.release.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.release.post>[0]
            options?: Parameters<typeof client.api.v3.release.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ReleaseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ReleaseprofileQueryKey() {
  return ['api', '/api/v3/releaseprofile'] as const
}

export function getApiV3ReleaseprofileQueryOptions(
  options?: Parameters<typeof client.api.v3.releaseprofile.get>[0],
) {
  return {
    queryKey: getApiV3ReleaseprofileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.releaseprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Releaseprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ReleaseprofileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.releaseprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ReleaseprofileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.releaseprofile.get({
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

export function getPostApiV3ReleaseprofileMutationKey() {
  return ['api', '/api/v3/releaseprofile', 'POST'] as const
}

export function getPostApiV3ReleaseprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.releaseprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.releaseprofile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.releaseprofile.post>[0]
      options?: Parameters<typeof client.api.v3.releaseprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ReleaseprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.releaseprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Releaseprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.releaseprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.releaseprofile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.releaseprofile.post>[0]
            options?: Parameters<typeof client.api.v3.releaseprofile.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ReleaseprofileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ReleaseprofileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.releaseprofile>[0]>,
) {
  return ['api', '/api/v3/releaseprofile/{id}', toValue(params)] as const
}

export function getApiV3ReleaseprofileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.releaseprofile>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3ReleaseprofileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .releaseprofile(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ReleaseprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.releaseprofile>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ReleaseprofileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3ReleaseprofileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .releaseprofile(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3ReleaseprofileIdMutationKey() {
  return ['api', '/api/v3/releaseprofile/{id}', 'PUT'] as const
}

export function getPutApiV3ReleaseprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.releaseprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ReleaseprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.releaseprofile(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ReleaseprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.releaseprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ReleaseprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV3ReleaseprofileIdMutationKey() {
  return ['api', '/api/v3/releaseprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV3ReleaseprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.releaseprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3ReleaseprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .releaseprofile(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3ReleaseprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.releaseprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3ReleaseprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV3ReleasePushMutationKey() {
  return ['api', '/api/v3/release/push', 'POST'] as const
}

export function getPostApiV3ReleasePushMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.push.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.release.push.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.release.push.post>[0]
      options?: Parameters<typeof client.api.v3.release.push.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ReleasePushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.release.push.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3ReleasePush<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.push.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.release.push.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.release.push.post>[0]
            options?: Parameters<typeof client.api.v3.release.push.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ReleasePushMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3RemotepathmappingQueryKey() {
  return ['api', '/api/v3/remotepathmapping'] as const
}

export function getApiV3RemotepathmappingQueryOptions(
  options?: Parameters<typeof client.api.v3.remotepathmapping.get>[0],
) {
  return {
    queryKey: getApiV3RemotepathmappingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.remotepathmapping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Remotepathmapping<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3RemotepathmappingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.remotepathmapping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3RemotepathmappingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.remotepathmapping.get({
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

export function getPostApiV3RemotepathmappingMutationKey() {
  return ['api', '/api/v3/remotepathmapping', 'POST'] as const
}

export function getPostApiV3RemotepathmappingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.remotepathmapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.remotepathmapping.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.remotepathmapping.post>[0]
      options?: Parameters<typeof client.api.v3.remotepathmapping.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3RemotepathmappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.remotepathmapping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Remotepathmapping<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.remotepathmapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.remotepathmapping.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.remotepathmapping.post>[0]
            options?: Parameters<typeof client.api.v3.remotepathmapping.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3RemotepathmappingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3RemotepathmappingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.remotepathmapping>[0]>,
) {
  return ['api', '/api/v3/remotepathmapping/{id}', toValue(params)] as const
}

export function getApiV3RemotepathmappingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.remotepathmapping>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3RemotepathmappingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .remotepathmapping(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3RemotepathmappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.remotepathmapping>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3RemotepathmappingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3RemotepathmappingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .remotepathmapping(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3RemotepathmappingIdMutationKey() {
  return ['api', '/api/v3/remotepathmapping/{id}', 'PUT'] as const
}

export function getPutApiV3RemotepathmappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.remotepathmapping>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3RemotepathmappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .remotepathmapping(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3RemotepathmappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.remotepathmapping>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3RemotepathmappingIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV3RemotepathmappingIdMutationKey() {
  return ['api', '/api/v3/remotepathmapping/{id}', 'DELETE'] as const
}

export function getDeleteApiV3RemotepathmappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.remotepathmapping>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3RemotepathmappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .remotepathmapping(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3RemotepathmappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.remotepathmapping>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3RemotepathmappingIdMutationOptions<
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

export function getApiV3RenameQueryKey(options?: Parameters<typeof client.api.v3.rename.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/rename', keyArgs] as const
}

export function getApiV3RenameQueryOptions(
  options?: Parameters<typeof client.api.v3.rename.get>[0],
) {
  return {
    queryKey: getApiV3RenameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.rename.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Rename<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.rename.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rename.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.rename.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.rename.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3RenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.rename.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3RenameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.rename.get({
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

export function getApiV3RenameBulkQueryKey(
  options?: Parameters<typeof client.api.v3.rename.bulk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/rename/bulk', keyArgs] as const
}

export function getApiV3RenameBulkQueryOptions(
  options?: Parameters<typeof client.api.v3.rename.bulk.get>[0],
) {
  return {
    queryKey: getApiV3RenameBulkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.rename.bulk.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3RenameBulk<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.rename.bulk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rename.bulk.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.rename.bulk.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.rename.bulk.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3RenameBulkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.rename.bulk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3RenameBulkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.rename.bulk.get({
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

export function getApiV3RootfolderQueryKey() {
  return ['api', '/api/v3/rootfolder'] as const
}

export function getApiV3RootfolderQueryOptions(
  options?: Parameters<typeof client.api.v3.rootfolder.get>[0],
) {
  return {
    queryKey: getApiV3RootfolderQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.rootfolder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Rootfolder<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3RootfolderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.rootfolder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3RootfolderQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.rootfolder.get({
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

export function getPostApiV3RootfolderMutationKey() {
  return ['api', '/api/v3/rootfolder', 'POST'] as const
}

export function getPostApiV3RootfolderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rootfolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.rootfolder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.rootfolder.post>[0]
      options?: Parameters<typeof client.api.v3.rootfolder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3RootfolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.rootfolder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Rootfolder<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rootfolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.rootfolder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.rootfolder.post>[0]
            options?: Parameters<typeof client.api.v3.rootfolder.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3RootfolderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3RootfolderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.rootfolder>[0]>,
) {
  return ['api', '/api/v3/rootfolder/{id}', toValue(params)] as const
}

export function getApiV3RootfolderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.rootfolder>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3RootfolderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .rootfolder(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3RootfolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.rootfolder>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3RootfolderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3RootfolderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .rootfolder(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV3RootfolderIdMutationKey() {
  return ['api', '/api/v3/rootfolder/{id}', 'DELETE'] as const
}

export function getDeleteApiV3RootfolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.rootfolder>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3RootfolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.rootfolder(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3RootfolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.rootfolder>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3RootfolderIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV3SeasonpassMutationKey() {
  return ['api', '/api/v3/seasonpass', 'POST'] as const
}

export function getPostApiV3SeasonpassMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.seasonpass.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.seasonpass.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.seasonpass.post>[0]
      options?: Parameters<typeof client.api.v3.seasonpass.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3SeasonpassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.seasonpass.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Seasonpass<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.seasonpass.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.seasonpass.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.seasonpass.post>[0]
            options?: Parameters<typeof client.api.v3.seasonpass.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3SeasonpassMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3SeriesQueryKey(options?: Parameters<typeof client.api.v3.series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/series', keyArgs] as const
}

export function getApiV3SeriesQueryOptions(
  options?: Parameters<typeof client.api.v3.series.get>[0],
) {
  return {
    queryKey: getApiV3SeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Series<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.series.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.series.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3SeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3SeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.series.get({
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

export function getPostApiV3SeriesMutationKey() {
  return ['api', '/api/v3/series', 'POST'] as const
}

export function getPostApiV3SeriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.series.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.series.post>[0]
      options?: Parameters<typeof client.api.v3.series.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3SeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.series.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Series<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.series.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.series.post>[0]
            options?: Parameters<typeof client.api.v3.series.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3SeriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3SeriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.series>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.series>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/series/{id}', toValue(params), keyArgs] as const
}

export function getApiV3SeriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.series>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.series>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3SeriesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .series(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3SeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3SeriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.series>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3SeriesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .series(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3SeriesIdMutationKey() {
  return ['api', '/api/v3/series/{id}', 'PUT'] as const
}

export function getPutApiV3SeriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.series>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.series>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.series>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3SeriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.series(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3SeriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.series>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.series>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.series>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3SeriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3SeriesIdMutationKey() {
  return ['api', '/api/v3/series/{id}', 'DELETE'] as const
}

export function getDeleteApiV3SeriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.series>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.series>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.series>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3SeriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.series(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3SeriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.series>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.series>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.series>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3SeriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV3SeriesEditorMutationKey() {
  return ['api', '/api/v3/series/editor', 'PUT'] as const
}

export function getPutApiV3SeriesEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.series.editor.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.series.editor.put>[0]
      options?: Parameters<typeof client.api.v3.series.editor.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3SeriesEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.series.editor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3SeriesEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.series.editor.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.series.editor.put>[0]
            options?: Parameters<typeof client.api.v3.series.editor.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3SeriesEditorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3SeriesEditorMutationKey() {
  return ['api', '/api/v3/series/editor', 'DELETE'] as const
}

export function getDeleteApiV3SeriesEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.editor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.series.editor.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.series.editor.delete>[0]
      options?: Parameters<typeof client.api.v3.series.editor.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3SeriesEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.series.editor.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3SeriesEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.editor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.series.editor.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.series.editor.delete>[0]
            options?: Parameters<typeof client.api.v3.series.editor.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3SeriesEditorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3SeriesIdFolderQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.series>[0]>,
) {
  return ['api', '/api/v3/series/{id}/folder', toValue(params)] as const
}

export function getApiV3SeriesIdFolderQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.series>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.series>['folder']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3SeriesIdFolderQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .series(toValue(params))
        .folder.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3SeriesIdFolder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['folder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['folder']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['folder']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['folder']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3SeriesIdFolderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.series>['folder']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3SeriesIdFolderQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .series(toValue(params))
          .folder.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3SeriesImportMutationKey() {
  return ['api', '/api/v3/series/import', 'POST'] as const
}

export function getPostApiV3SeriesImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.series.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.series.import.post>[0]
      options?: Parameters<typeof client.api.v3.series.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3SeriesImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.series.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3SeriesImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.series.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.series.import.post>[0]
            options?: Parameters<typeof client.api.v3.series.import.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3SeriesImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3SeriesLookupQueryKey(
  options?: Parameters<typeof client.api.v3.series.lookup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/series/lookup', keyArgs] as const
}

export function getApiV3SeriesLookupQueryOptions(
  options?: Parameters<typeof client.api.v3.series.lookup.get>[0],
) {
  return {
    queryKey: getApiV3SeriesLookupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.series.lookup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3SeriesLookup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.series.lookup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.lookup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.series.lookup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.series.lookup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3SeriesLookupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.series.lookup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3SeriesLookupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.series.lookup.get({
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

export function getLoggedoutQueryKey() {
  return ['loggedout', '/loggedout'] as const
}

export function getLoggedoutQueryOptions(options?: Parameters<typeof client.loggedout.get>[0]) {
  return {
    queryKey: getLoggedoutQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loggedout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLoggedout<
  TData = Extract<Awaited<ReturnType<typeof client.loggedout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.loggedout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.loggedout.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.loggedout.get>>, { error: null }>['data'],
          ReturnType<typeof getLoggedoutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.loggedout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLoggedoutQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loggedout.get({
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

export function getContentPathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.content>[0]>,
) {
  return ['content', '/content/{path}', toValue(params)] as const
}

export function getContentPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.content>[0]>,
  options?: Parameters<ReturnType<typeof client.content>['get']>[0],
) {
  return {
    queryKey: computed(() => getContentPathQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .content(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContentPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.content>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContentPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.content>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContentPathQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .content(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function getPathQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{path}', '/{path}', toValue(params)] as const
}

export function getPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  return {
    queryKey: computed(() => getPathQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePath<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          ReturnType<typeof getPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPathQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).get({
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

export function getApiV3SystemStatusQueryKey() {
  return ['api', '/api/v3/system/status'] as const
}

export function getApiV3SystemStatusQueryOptions(
  options?: Parameters<typeof client.api.v3.system.status.get>[0],
) {
  return {
    queryKey: getApiV3SystemStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.system.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3SystemStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.system.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.system.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3SystemStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3SystemStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.system.status.get({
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

export function getApiV3SystemRoutesQueryKey() {
  return ['api', '/api/v3/system/routes'] as const
}

export function getApiV3SystemRoutesQueryOptions(
  options?: Parameters<typeof client.api.v3.system.routes.get>[0],
) {
  return {
    queryKey: getApiV3SystemRoutesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.system.routes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3SystemRoutes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.routes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.system.routes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.system.routes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3SystemRoutesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3SystemRoutesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.system.routes.get({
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

export function getApiV3SystemRoutesDuplicateQueryKey() {
  return ['api', '/api/v3/system/routes/duplicate'] as const
}

export function getApiV3SystemRoutesDuplicateQueryOptions(
  options?: Parameters<typeof client.api.v3.system.routes.duplicate.get>[0],
) {
  return {
    queryKey: getApiV3SystemRoutesDuplicateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.system.routes.duplicate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3SystemRoutesDuplicate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3SystemRoutesDuplicateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.routes.duplicate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3SystemRoutesDuplicateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.system.routes.duplicate.get({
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

export function getPostApiV3SystemShutdownMutationKey() {
  return ['api', '/api/v3/system/shutdown', 'POST'] as const
}

export function getPostApiV3SystemShutdownMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.system.shutdown.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.system.shutdown.post>[0]
      options?: Parameters<typeof client.api.v3.system.shutdown.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3SystemShutdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.system.shutdown.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3SystemShutdown<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.system.shutdown.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v3.system.shutdown.post>[0]
            options?: Parameters<typeof client.api.v3.system.shutdown.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3SystemShutdownMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3SystemRestartMutationKey() {
  return ['api', '/api/v3/system/restart', 'POST'] as const
}

export function getPostApiV3SystemRestartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.restart.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.system.restart.post>[0]
      options?: Parameters<typeof client.api.v3.system.restart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3SystemRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.system.restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3SystemRestart<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.system.restart.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v3.system.restart.post>[0]
            options?: Parameters<typeof client.api.v3.system.restart.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3SystemRestartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3TagQueryKey() {
  return ['api', '/api/v3/tag'] as const
}

export function getApiV3TagQueryOptions(options?: Parameters<typeof client.api.v3.tag.get>[0]) {
  return {
    queryKey: getApiV3TagQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.tag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Tag<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.tag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.tag.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.tag.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3TagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.tag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3TagQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.tag.get({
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

export function getPostApiV3TagMutationKey() {
  return ['api', '/api/v3/tag', 'POST'] as const
}

export function getPostApiV3TagMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.tag.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.tag.post>[0]
      options?: Parameters<typeof client.api.v3.tag.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3TagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Tag<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.tag.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.tag.post>[0]
            options?: Parameters<typeof client.api.v3.tag.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3TagMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3TagIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.tag>[0]>,
) {
  return ['api', '/api/v3/tag/{id}', toValue(params)] as const
}

export function getApiV3TagIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.tag>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.tag>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3TagIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .tag(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3TagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.tag>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3TagIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.tag>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3TagIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .tag(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3TagIdMutationKey() {
  return ['api', '/api/v3/tag/{id}', 'PUT'] as const
}

export function getPutApiV3TagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.tag>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3TagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.tag(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3TagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.tag>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3TagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3TagIdMutationKey() {
  return ['api', '/api/v3/tag/{id}', 'DELETE'] as const
}

export function getDeleteApiV3TagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.tag>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3TagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.tag(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3TagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.tag>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3TagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3TagDetailQueryKey() {
  return ['api', '/api/v3/tag/detail'] as const
}

export function getApiV3TagDetailQueryOptions(
  options?: Parameters<typeof client.api.v3.tag.detail.get>[0],
) {
  return {
    queryKey: getApiV3TagDetailQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.tag.detail.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3TagDetail<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3TagDetailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.tag.detail.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3TagDetailQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.tag.detail.get({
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

export function getApiV3TagDetailIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.tag.detail>[0]>,
) {
  return ['api', '/api/v3/tag/detail/{id}', toValue(params)] as const
}

export function getApiV3TagDetailIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.tag.detail>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.tag.detail>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3TagDetailIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.tag
        .detail(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3TagDetailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.tag.detail>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3TagDetailIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.tag.detail>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3TagDetailIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.tag
          .detail(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3SystemTaskQueryKey() {
  return ['api', '/api/v3/system/task'] as const
}

export function getApiV3SystemTaskQueryOptions(
  options?: Parameters<typeof client.api.v3.system.task.get>[0],
) {
  return {
    queryKey: getApiV3SystemTaskQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.system.task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3SystemTask<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.task.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.system.task.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.system.task.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3SystemTaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3SystemTaskQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.system.task.get({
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

export function getApiV3SystemTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.system.task>[0]>,
) {
  return ['api', '/api/v3/system/task/{id}', toValue(params)] as const
}

export function getApiV3SystemTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.system.task>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.system.task>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3SystemTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.system
        .task(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3SystemTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.system.task>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3SystemTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.system.task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3SystemTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.system
          .task(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3ConfigUiIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.ui>[0]>,
) {
  return ['api', '/api/v3/config/ui/{id}', toValue(params)] as const
}

export function getApiV3ConfigUiIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.ui>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3ConfigUiIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config
        .ui(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigUiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.ui>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3ConfigUiIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3ConfigUiIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config
          .ui(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3ConfigUiIdMutationKey() {
  return ['api', '/api/v3/config/ui/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigUiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.ui>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigUiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config.ui(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigUiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.config.ui>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigUiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ConfigUiQueryKey() {
  return ['api', '/api/v3/config/ui'] as const
}

export function getApiV3ConfigUiQueryOptions(
  options?: Parameters<typeof client.api.v3.config.ui.get>[0],
) {
  return {
    queryKey: getApiV3ConfigUiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.config.ui.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3ConfigUi<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3ConfigUiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.ui.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3ConfigUiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.config.ui.get({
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

export function getApiV3UpdateQueryKey() {
  return ['api', '/api/v3/update'] as const
}

export function getApiV3UpdateQueryOptions(
  options?: Parameters<typeof client.api.v3.update.get>[0],
) {
  return {
    queryKey: getApiV3UpdateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.update.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3Update<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.update.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.update.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.update.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.update.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3UpdateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3UpdateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.update.get({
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

export function getApiV3LogFileUpdateQueryKey() {
  return ['api', '/api/v3/log/file/update'] as const
}

export function getApiV3LogFileUpdateQueryOptions(
  options?: Parameters<typeof client.api.v3.log.file.update.get>[0],
) {
  return {
    queryKey: getApiV3LogFileUpdateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.log.file.update.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3LogFileUpdate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3LogFileUpdateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.log.file.update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3LogFileUpdateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.log.file.update.get({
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

export function getApiV3LogFileUpdateFilenameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.log.file.update>[0]>,
) {
  return ['api', '/api/v3/log/file/update/{filename}', toValue(params)] as const
}

export function getApiV3LogFileUpdateFilenameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.log.file.update>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.log.file.update>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3LogFileUpdateFilenameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.log.file
        .update(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3LogFileUpdateFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.log.file.update>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3LogFileUpdateFilenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.log.file.update>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3LogFileUpdateFilenameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.log.file
          .update(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
