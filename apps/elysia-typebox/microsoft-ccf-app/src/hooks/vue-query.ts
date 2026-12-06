import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getAppKey() {
  return ['app'] as const
}

export function getAppApiQueryKey() {
  return ['app', '/app/api'] as const
}

export function getAppApiQueryOptions(options?: Parameters<typeof client.app.api.get>[0]) {
  return {
    queryKey: getAppApiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppApi<
  TData = Extract<Awaited<ReturnType<typeof client.app.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.app.api.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.app.api.get>>, { error: null }>['data'],
          ReturnType<typeof getAppApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppApiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.api.get({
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

export function getAppCommitQueryKey(options?: Parameters<typeof client.app.commit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/commit', keyArgs] as const
}

export function getAppCommitQueryOptions(options?: Parameters<typeof client.app.commit.get>[0]) {
  return {
    queryKey: getAppCommitQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.commit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppCommit<
  TData = Extract<Awaited<ReturnType<typeof client.app.commit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.commit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.app.commit.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.app.commit.get>>, { error: null }>['data'],
          ReturnType<typeof getAppCommitQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.commit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppCommitQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.commit.get({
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

export function getAppCoseSignaturesConfigQueryKey() {
  return ['app', '/app/cose_signatures_config'] as const
}

export function getAppCoseSignaturesConfigQueryOptions(
  options?: Parameters<typeof client.app.cose_signatures_config.get>[0],
) {
  return {
    queryKey: getAppCoseSignaturesConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.cose_signatures_config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppCoseSignaturesConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.cose_signatures_config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.cose_signatures_config.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.cose_signatures_config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.cose_signatures_config.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppCoseSignaturesConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.cose_signatures_config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppCoseSignaturesConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.cose_signatures_config.get({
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

export function getAppCustomAuthQueryKey() {
  return ['app', '/app/custom_auth'] as const
}

export function getAppCustomAuthQueryOptions(
  options?: Parameters<typeof client.app.custom_auth.get>[0],
) {
  return {
    queryKey: getAppCustomAuthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.custom_auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppCustomAuth<
  TData = Extract<Awaited<ReturnType<typeof client.app.custom_auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.custom_auth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.app.custom_auth.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.app.custom_auth.get>>, { error: null }>['data'],
          ReturnType<typeof getAppCustomAuthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.custom_auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppCustomAuthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.custom_auth.get({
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

export function getAppLogBlockingPrivateQueryKey(
  options: Parameters<typeof client.app.log.blocking.private.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/blocking/private', keyArgs] as const
}

export function getAppLogBlockingPrivateQueryOptions(
  options: Parameters<typeof client.app.log.blocking.private.get>[0],
) {
  return {
    queryKey: getAppLogBlockingPrivateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.blocking.private.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogBlockingPrivate<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.blocking.private.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.blocking.private.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.blocking.private.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.blocking.private.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogBlockingPrivateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.blocking.private.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogBlockingPrivateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.blocking.private.get({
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

export function getPostAppLogBlockingPrivateMutationKey() {
  return ['app', '/app/log/blocking/private', 'POST'] as const
}

export function getPostAppLogBlockingPrivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.blocking.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.blocking.private.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.app.log.blocking.private.post>[0]
      options?: Parameters<typeof client.app.log.blocking.private.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogBlockingPrivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.blocking.private.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogBlockingPrivate<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.blocking.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.blocking.private.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.app.log.blocking.private.post>[0]
            options?: Parameters<typeof client.app.log.blocking.private.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogBlockingPrivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppLogBlockingPrivateReceiptMutationKey() {
  return ['app', '/app/log/blocking/private/receipt', 'POST'] as const
}

export function getPostAppLogBlockingPrivateReceiptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.blocking.private.receipt.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.blocking.private.receipt.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.app.log.blocking.private.receipt.post>[0]
      options?: Parameters<typeof client.app.log.blocking.private.receipt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogBlockingPrivateReceiptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.blocking.private.receipt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogBlockingPrivateReceipt<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.blocking.private.receipt.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.blocking.private.receipt.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.app.log.blocking.private.receipt.post>[0]
            options?: Parameters<typeof client.app.log.blocking.private.receipt.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogBlockingPrivateReceiptMutationOptions<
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

export function getPostAppLogCoseSignedContentMutationKey() {
  return ['app', '/app/log/cose_signed_content', 'POST'] as const
}

export function getPostAppLogCoseSignedContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.cose_signed_content.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.cose_signed_content.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.app.log.cose_signed_content.post>[0]
      options?: Parameters<typeof client.app.log.cose_signed_content.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogCoseSignedContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.cose_signed_content.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogCoseSignedContent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.cose_signed_content.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.cose_signed_content.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.app.log.cose_signed_content.post>[0]
            options?: Parameters<typeof client.app.log.cose_signed_content.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogCoseSignedContentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppLogPrivateQueryKey(
  options: Parameters<typeof client.app.log.private.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private', keyArgs] as const
}

export function getAppLogPrivateQueryOptions(
  options: Parameters<typeof client.app.log.private.get>[0],
) {
  return {
    queryKey: getAppLogPrivateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.private.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPrivate<
  TData = Extract<Awaited<ReturnType<typeof client.app.log.private.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.app.log.private.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.app.log.private.get>>, { error: null }>['data'],
          ReturnType<typeof getAppLogPrivateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPrivateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.private.get({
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

export function getPostAppLogPrivateMutationKey() {
  return ['app', '/app/log/private', 'POST'] as const
}

export function getPostAppLogPrivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.app.log.private.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.app.log.private.post>[0]
      options?: Parameters<typeof client.app.log.private.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogPrivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.private.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogPrivate<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.app.log.private.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.app.log.private.post>[0]
            options?: Parameters<typeof client.app.log.private.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogPrivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAppLogPrivateMutationKey() {
  return ['app', '/app/log/private', 'DELETE'] as const
}

export function getDeleteAppLogPrivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.app.log.private.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.app.log.private.delete>[0]
      options: Parameters<typeof client.app.log.private.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppLogPrivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.private.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppLogPrivate<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.app.log.private.delete>[0]
            options: Parameters<typeof client.app.log.private.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppLogPrivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppLogPrivateAdminOnlyMutationKey() {
  return ['app', '/app/log/private/admin_only', 'POST'] as const
}

export function getPostAppLogPrivateAdminOnlyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.admin_only.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.private.admin_only.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.app.log.private.admin_only.post>[0]
      options?: Parameters<typeof client.app.log.private.admin_only.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogPrivateAdminOnlyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.private.admin_only.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogPrivateAdminOnly<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.admin_only.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.admin_only.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.app.log.private.admin_only.post>[0]
            options?: Parameters<typeof client.app.log.private.admin_only.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogPrivateAdminOnlyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAppLogPrivateAllMutationKey() {
  return ['app', '/app/log/private/all', 'DELETE'] as const
}

export function getDeleteAppLogPrivateAllMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.all.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.app.log.private.all.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.app.log.private.all.delete>[0]
      options?: Parameters<typeof client.app.log.private.all.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppLogPrivateAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.private.all.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppLogPrivateAll<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.all.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.all.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.app.log.private.all.delete>[0]
            options?: Parameters<typeof client.app.log.private.all.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppLogPrivateAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppLogPrivateAnonymousMutationKey() {
  return ['app', '/app/log/private/anonymous', 'POST'] as const
}

export function getPostAppLogPrivateAnonymousMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.anonymous.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.private.anonymous.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.app.log.private.anonymous.post>[0]
      options?: Parameters<typeof client.app.log.private.anonymous.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogPrivateAnonymousMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.private.anonymous.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogPrivateAnonymous<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.anonymous.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.anonymous.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.app.log.private.anonymous.post>[0]
            options?: Parameters<typeof client.app.log.private.anonymous.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogPrivateAnonymousMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppLogPrivateAnonymousV2MutationKey() {
  return ['app', '/app/log/private/anonymous/v2', 'POST'] as const
}

export function getPostAppLogPrivateAnonymousV2MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.anonymous.v2.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.private.anonymous.v2.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.app.log.private.anonymous.v2.post>[0]
      options?: Parameters<typeof client.app.log.private.anonymous.v2.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogPrivateAnonymousV2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.private.anonymous.v2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogPrivateAnonymousV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.anonymous.v2.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.anonymous.v2.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.app.log.private.anonymous.v2.post>[0]
            options?: Parameters<typeof client.app.log.private.anonymous.v2.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogPrivateAnonymousV2MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppLogPrivateBackupQueryKey(
  options: Parameters<typeof client.app.log.private.backup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private/backup', keyArgs] as const
}

export function getAppLogPrivateBackupQueryOptions(
  options: Parameters<typeof client.app.log.private.backup.get>[0],
) {
  return {
    queryKey: getAppLogPrivateBackupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.private.backup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPrivateBackup<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.backup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.backup.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.backup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.backup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPrivateBackupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.backup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPrivateBackupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.private.backup.get({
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

export function getAppLogPrivateCommittedQueryKey(
  options: Parameters<typeof client.app.log.private.committed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private/committed', keyArgs] as const
}

export function getAppLogPrivateCommittedQueryOptions(
  options: Parameters<typeof client.app.log.private.committed.get>[0],
) {
  return {
    queryKey: getAppLogPrivateCommittedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.private.committed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPrivateCommitted<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.committed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.committed.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.committed.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.committed.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPrivateCommittedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.committed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPrivateCommittedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.private.committed.get({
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

export function getAppLogPrivateCountQueryKey() {
  return ['app', '/app/log/private/count'] as const
}

export function getAppLogPrivateCountQueryOptions(
  options?: Parameters<typeof client.app.log.private.count.get>[0],
) {
  return {
    queryKey: getAppLogPrivateCountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.private.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPrivateCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.count.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPrivateCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.private.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPrivateCountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.private.count.get({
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

export function getAppLogPrivateHistoricalQueryKey(
  options: Parameters<typeof client.app.log.private.historical.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private/historical', keyArgs] as const
}

export function getAppLogPrivateHistoricalQueryOptions(
  options: Parameters<typeof client.app.log.private.historical.get>[0],
) {
  return {
    queryKey: getAppLogPrivateHistoricalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.private.historical.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPrivateHistorical<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.historical.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.historical.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.historical.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.historical.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPrivateHistoricalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.historical.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPrivateHistoricalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.private.historical.get({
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

export function getAppLogPrivateHistoricalHandleQueryKey(
  options: Parameters<typeof client.app.log.private.historical.handle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private/historical/handle', keyArgs] as const
}

export function getAppLogPrivateHistoricalHandleQueryOptions(
  options: Parameters<typeof client.app.log.private.historical.handle.get>[0],
) {
  return {
    queryKey: getAppLogPrivateHistoricalHandleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.private.historical.handle.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPrivateHistoricalHandle<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.historical.handle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.historical.handle.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.historical.handle.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.historical.handle.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPrivateHistoricalHandleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.historical.handle.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPrivateHistoricalHandleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.private.historical.handle.get({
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

export function getAppLogPrivateHistoricalSparseQueryKey(
  options: Parameters<typeof client.app.log.private.historical.sparse.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private/historical/sparse', keyArgs] as const
}

export function getAppLogPrivateHistoricalSparseQueryOptions(
  options: Parameters<typeof client.app.log.private.historical.sparse.get>[0],
) {
  return {
    queryKey: getAppLogPrivateHistoricalSparseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.private.historical.sparse.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPrivateHistoricalSparse<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.historical.sparse.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.historical.sparse.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.historical.sparse.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.historical.sparse.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPrivateHistoricalSparseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.historical.sparse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPrivateHistoricalSparseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.private.historical.sparse.get({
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

export function getAppLogPrivateHistoricalReceiptQueryKey(
  options: Parameters<typeof client.app.log.private.historical_receipt.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private/historical_receipt', keyArgs] as const
}

export function getAppLogPrivateHistoricalReceiptQueryOptions(
  options: Parameters<typeof client.app.log.private.historical_receipt.get>[0],
) {
  return {
    queryKey: getAppLogPrivateHistoricalReceiptQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.private.historical_receipt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPrivateHistoricalReceipt<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.historical_receipt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.historical_receipt.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.historical_receipt.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.historical_receipt.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPrivateHistoricalReceiptQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.historical_receipt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPrivateHistoricalReceiptQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.private.historical_receipt.get({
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

export function getPostAppLogPrivateInstallCommittedIndexMutationKey() {
  return ['app', '/app/log/private/install_committed_index', 'POST'] as const
}

export function getPostAppLogPrivateInstallCommittedIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.install_committed_index.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.private.install_committed_index.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.app.log.private.install_committed_index.post>[0]
      options?: Parameters<typeof client.app.log.private.install_committed_index.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogPrivateInstallCommittedIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.private.install_committed_index.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogPrivateInstallCommittedIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.install_committed_index.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.install_committed_index.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.app.log.private.install_committed_index.post>[0]
            options?: Parameters<typeof client.app.log.private.install_committed_index.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogPrivateInstallCommittedIndexMutationOptions<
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

export function getPostAppLogPrivateOptionalCommitMutationKey() {
  return ['app', '/app/log/private/optional_commit', 'POST'] as const
}

export function getPostAppLogPrivateOptionalCommitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.optional_commit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.private.optional_commit.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.app.log.private.optional_commit.post>[0]
      options?: Parameters<typeof client.app.log.private.optional_commit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogPrivateOptionalCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.private.optional_commit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogPrivateOptionalCommit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.optional_commit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.optional_commit.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.app.log.private.optional_commit.post>[0]
            options?: Parameters<typeof client.app.log.private.optional_commit.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogPrivateOptionalCommitMutationOptions<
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

export function getPostAppLogPrivatePrefixCertMutationKey() {
  return ['app', '/app/log/private/prefix_cert', 'POST'] as const
}

export function getPostAppLogPrivatePrefixCertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.prefix_cert.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.private.prefix_cert.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.app.log.private.prefix_cert.post>[0]
      options?: Parameters<typeof client.app.log.private.prefix_cert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogPrivatePrefixCertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.private.prefix_cert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogPrivatePrefixCert<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.prefix_cert.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.prefix_cert.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.app.log.private.prefix_cert.post>[0]
            options?: Parameters<typeof client.app.log.private.prefix_cert.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogPrivatePrefixCertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppLogPrivateRawTextIdMutationKey() {
  return ['app', '/app/log/private/raw_text/{id}', 'POST'] as const
}

export function getPostAppLogPrivateRawTextIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app.log.private.raw_text>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.app.log.private.raw_text>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.app.log.private.raw_text>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.app.log.private.raw_text>['post']>[0]
      options?: Parameters<ReturnType<typeof client.app.log.private.raw_text>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogPrivateRawTextIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.private
        .raw_text(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogPrivateRawTextId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app.log.private.raw_text>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.app.log.private.raw_text>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.app.log.private.raw_text>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.app.log.private.raw_text>['post']>[0]
            options?: Parameters<ReturnType<typeof client.app.log.private.raw_text>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogPrivateRawTextIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppLogPrivateUninstallCommittedIndexMutationKey() {
  return ['app', '/app/log/private/uninstall_committed_index', 'POST'] as const
}

export function getPostAppLogPrivateUninstallCommittedIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.uninstall_committed_index.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.private.uninstall_committed_index.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.app.log.private.uninstall_committed_index.post>[0]
      options?: Parameters<typeof client.app.log.private.uninstall_committed_index.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogPrivateUninstallCommittedIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.private.uninstall_committed_index.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogPrivateUninstallCommittedIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.uninstall_committed_index.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.uninstall_committed_index.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.app.log.private.uninstall_committed_index.post>[0]
            options?: Parameters<typeof client.app.log.private.uninstall_committed_index.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogPrivateUninstallCommittedIndexMutationOptions<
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

export function getAppLogPublicQueryKey(options: Parameters<typeof client.app.log.public.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public', keyArgs] as const
}

export function getAppLogPublicQueryOptions(
  options: Parameters<typeof client.app.log.public.get>[0],
) {
  return {
    queryKey: getAppLogPublicQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.public.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPublic<
  TData = Extract<Awaited<ReturnType<typeof client.app.log.public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.app.log.public.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.app.log.public.get>>, { error: null }>['data'],
          ReturnType<typeof getAppLogPublicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.public.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPublicQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.public.get({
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

export function getPostAppLogPublicMutationKey() {
  return ['app', '/app/log/public', 'POST'] as const
}

export function getPostAppLogPublicMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.app.log.public.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.app.log.public.post>[0]
      options?: Parameters<typeof client.app.log.public.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogPublicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.public.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.app.log.public.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.app.log.public.post>[0]
            options?: Parameters<typeof client.app.log.public.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogPublicMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAppLogPublicMutationKey() {
  return ['app', '/app/log/public', 'DELETE'] as const
}

export function getDeleteAppLogPublicMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.app.log.public.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.app.log.public.delete>[0]
      options: Parameters<typeof client.app.log.public.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppLogPublicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.public.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppLogPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.app.log.public.delete>[0]
            options: Parameters<typeof client.app.log.public.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppLogPublicMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAppLogPublicAllMutationKey() {
  return ['app', '/app/log/public/all', 'DELETE'] as const
}

export function getDeleteAppLogPublicAllMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.all.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.app.log.public.all.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.app.log.public.all.delete>[0]
      options?: Parameters<typeof client.app.log.public.all.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppLogPublicAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.public.all.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppLogPublicAll<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.all.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.all.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.app.log.public.all.delete>[0]
            options?: Parameters<typeof client.app.log.public.all.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppLogPublicAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppLogPublicBackupQueryKey(
  options: Parameters<typeof client.app.log.public.backup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public/backup', keyArgs] as const
}

export function getAppLogPublicBackupQueryOptions(
  options: Parameters<typeof client.app.log.public.backup.get>[0],
) {
  return {
    queryKey: getAppLogPublicBackupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.public.backup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPublicBackup<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.backup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.backup.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.backup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.backup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPublicBackupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.public.backup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPublicBackupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.public.backup.get({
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

export function getAppLogPublicCoseEndorsementsQueryKey(
  options?: Parameters<typeof client.app.log.public.cose_endorsements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public/cose_endorsements', keyArgs] as const
}

export function getAppLogPublicCoseEndorsementsQueryOptions(
  options?: Parameters<typeof client.app.log.public.cose_endorsements.get>[0],
) {
  return {
    queryKey: getAppLogPublicCoseEndorsementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.public.cose_endorsements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPublicCoseEndorsements<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.cose_endorsements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.cose_endorsements.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.cose_endorsements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.cose_endorsements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPublicCoseEndorsementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.public.cose_endorsements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPublicCoseEndorsementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.public.cose_endorsements.get({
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

export function getAppLogPublicCoseReceiptQueryKey(
  options?: Parameters<typeof client.app.log.public.cose_receipt.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public/cose_receipt', keyArgs] as const
}

export function getAppLogPublicCoseReceiptQueryOptions(
  options?: Parameters<typeof client.app.log.public.cose_receipt.get>[0],
) {
  return {
    queryKey: getAppLogPublicCoseReceiptQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.public.cose_receipt.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPublicCoseReceipt<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.cose_receipt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.cose_receipt.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.cose_receipt.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.cose_receipt.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPublicCoseReceiptQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.public.cose_receipt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPublicCoseReceiptQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.public.cose_receipt.get({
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

export function getAppLogPublicCoseSignatureQueryKey(
  options?: Parameters<typeof client.app.log.public.cose_signature.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public/cose_signature', keyArgs] as const
}

export function getAppLogPublicCoseSignatureQueryOptions(
  options?: Parameters<typeof client.app.log.public.cose_signature.get>[0],
) {
  return {
    queryKey: getAppLogPublicCoseSignatureQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.public.cose_signature.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPublicCoseSignature<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.cose_signature.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.cose_signature.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.cose_signature.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.cose_signature.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPublicCoseSignatureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.public.cose_signature.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPublicCoseSignatureQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.public.cose_signature.get({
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

export function getAppLogPublicCountQueryKey() {
  return ['app', '/app/log/public/count'] as const
}

export function getAppLogPublicCountQueryOptions(
  options?: Parameters<typeof client.app.log.public.count.get>[0],
) {
  return {
    queryKey: getAppLogPublicCountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.public.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPublicCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.count.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPublicCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.public.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPublicCountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.public.count.get({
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

export function getAppLogPublicHistoricalRangeQueryKey(
  options: Parameters<typeof client.app.log.public.historical.range.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public/historical/range', keyArgs] as const
}

export function getAppLogPublicHistoricalRangeQueryOptions(
  options: Parameters<typeof client.app.log.public.historical.range.get>[0],
) {
  return {
    queryKey: getAppLogPublicHistoricalRangeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.public.historical.range.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPublicHistoricalRange<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.historical.range.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.historical.range.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.historical.range.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.historical.range.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPublicHistoricalRangeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.public.historical.range.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPublicHistoricalRangeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.public.historical.range.get({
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

export function getAppLogPublicHistoricalReceiptQueryKey(
  options: Parameters<typeof client.app.log.public.historical_receipt.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public/historical_receipt', keyArgs] as const
}

export function getAppLogPublicHistoricalReceiptQueryOptions(
  options: Parameters<typeof client.app.log.public.historical_receipt.get>[0],
) {
  return {
    queryKey: getAppLogPublicHistoricalReceiptQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.public.historical_receipt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPublicHistoricalReceipt<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.historical_receipt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.historical_receipt.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.historical_receipt.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.historical_receipt.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPublicHistoricalReceiptQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.public.historical_receipt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPublicHistoricalReceiptQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.public.historical_receipt.get({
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

export function getAppLogPublicTrustedKeysQueryKey() {
  return ['app', '/app/log/public/trusted_keys'] as const
}

export function getAppLogPublicTrustedKeysQueryOptions(
  options?: Parameters<typeof client.app.log.public.trusted_keys.get>[0],
) {
  return {
    queryKey: getAppLogPublicTrustedKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.public.trusted_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPublicTrustedKeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.trusted_keys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.trusted_keys.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.trusted_keys.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.trusted_keys.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPublicTrustedKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.public.trusted_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPublicTrustedKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.public.trusted_keys.get({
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

export function getAppLogPublicVerifyCoseReceiptQueryKey() {
  return ['app', '/app/log/public/verify_cose_receipt'] as const
}

export function getAppLogPublicVerifyCoseReceiptQueryOptions(
  options?: Parameters<typeof client.app.log.public.verify_cose_receipt.get>[0],
) {
  return {
    queryKey: getAppLogPublicVerifyCoseReceiptQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.public.verify_cose_receipt.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogPublicVerifyCoseReceipt<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.verify_cose_receipt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.verify_cose_receipt.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.verify_cose_receipt.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.verify_cose_receipt.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogPublicVerifyCoseReceiptQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.public.verify_cose_receipt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogPublicVerifyCoseReceiptQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.public.verify_cose_receipt.get({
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

export function getAppLogRequestQueryQueryKey() {
  return ['app', '/app/log/request_query'] as const
}

export function getAppLogRequestQueryQueryOptions(
  options?: Parameters<typeof client.app.log.request_query.get>[0],
) {
  return {
    queryKey: getAppLogRequestQueryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.request_query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogRequestQuery<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.request_query.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.request_query.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.request_query.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.request_query.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogRequestQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.request_query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogRequestQueryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.request_query.get({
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

export function getPostAppLogSignedStatementMutationKey() {
  return ['app', '/app/log/signed_statement', 'POST'] as const
}

export function getPostAppLogSignedStatementMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.signed_statement.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.signed_statement.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.app.log.signed_statement.post>[0]
      options?: Parameters<typeof client.app.log.signed_statement.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppLogSignedStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.log.signed_statement.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppLogSignedStatement<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.signed_statement.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.signed_statement.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.app.log.signed_statement.post>[0]
            options?: Parameters<typeof client.app.log.signed_statement.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppLogSignedStatementMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppLogTransparentStatementQueryKey() {
  return ['app', '/app/log/transparent_statement'] as const
}

export function getAppLogTransparentStatementQueryOptions(
  options?: Parameters<typeof client.app.log.transparent_statement.get>[0],
) {
  return {
    queryKey: getAppLogTransparentStatementQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.log.transparent_statement.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppLogTransparentStatement<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.transparent_statement.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.transparent_statement.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.transparent_statement.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.app.log.transparent_statement.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppLogTransparentStatementQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.transparent_statement.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppLogTransparentStatementQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.log.transparent_statement.get({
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

export function getPostAppMultiAuthMutationKey() {
  return ['app', '/app/multi_auth', 'POST'] as const
}

export function getPostAppMultiAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.app.multi_auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.app.multi_auth.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.app.multi_auth.post>[0]
      options?: Parameters<typeof client.app.multi_auth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppMultiAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.multi_auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppMultiAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.app.multi_auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.app.multi_auth.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.app.multi_auth.post>[0]
            options?: Parameters<typeof client.app.multi_auth.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppMultiAuthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppReceiptQueryKey(options: Parameters<typeof client.app.receipt.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/receipt', keyArgs] as const
}

export function getAppReceiptQueryOptions(options: Parameters<typeof client.app.receipt.get>[0]) {
  return {
    queryKey: getAppReceiptQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.receipt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppReceipt<
  TData = Extract<Awaited<ReturnType<typeof client.app.receipt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.receipt.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.app.receipt.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.app.receipt.get>>, { error: null }>['data'],
          ReturnType<typeof getAppReceiptQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.receipt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppReceiptQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.receipt.get({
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

export function getAppReceiptCoseQueryKey(
  options: Parameters<typeof client.app.receipt.cose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/receipt/cose', keyArgs] as const
}

export function getAppReceiptCoseQueryOptions(
  options: Parameters<typeof client.app.receipt.cose.get>[0],
) {
  return {
    queryKey: getAppReceiptCoseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.receipt.cose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppReceiptCose<
  TData = Extract<Awaited<ReturnType<typeof client.app.receipt.cose.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.receipt.cose.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.app.receipt.cose.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.app.receipt.cose.get>>, { error: null }>['data'],
          ReturnType<typeof getAppReceiptCoseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.receipt.cose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppReceiptCoseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.receipt.cose.get({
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

export function getAppTxQueryKey(options: Parameters<typeof client.app.tx.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/tx', keyArgs] as const
}

export function getAppTxQueryOptions(options: Parameters<typeof client.app.tx.get>[0]) {
  return {
    queryKey: getAppTxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.tx.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppTx<
  TData = Extract<Awaited<ReturnType<typeof client.app.tx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.tx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.app.tx.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.app.tx.get>>, { error: null }>['data'],
          ReturnType<typeof getAppTxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.tx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppTxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.tx.get({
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
