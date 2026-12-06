import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAppKey() {
  return ['app'] as const
}

export function getAppApiQueryKey() {
  return ['app', '/app/api'] as const
}

export function getAppApiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.app.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.api.get>>['error'], null>,
>(options?: Parameters<typeof client.app.api.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app.api.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppApiQueryKey>
  >({
    queryKey: getAppApiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppApi<
  TData = Extract<Awaited<ReturnType<typeof client.app.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.api.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.app.api.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAppApiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.api.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppApiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppCommitQueryKey(options?: Parameters<typeof client.app.commit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/commit', keyArgs] as const
}

export function getAppCommitQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.app.commit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.commit.get>>['error'], null>,
>(options?: Parameters<typeof client.app.commit.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app.commit.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppCommitQueryKey>
  >({
    queryKey: getAppCommitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.commit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppCommit<
  TData = Extract<Awaited<ReturnType<typeof client.app.commit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.commit.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.app.commit.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAppCommitQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.commit.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppCommitQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppCoseSignaturesConfigQueryKey() {
  return ['app', '/app/cose_signatures_config'] as const
}

export function getAppCoseSignaturesConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.cose_signatures_config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.cose_signatures_config.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.app.cose_signatures_config.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.cose_signatures_config.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppCoseSignaturesConfigQueryKey>
  >({
    queryKey: getAppCoseSignaturesConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.cose_signatures_config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppCoseSignaturesConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.cose_signatures_config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.cose_signatures_config.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.cose_signatures_config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppCoseSignaturesConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.cose_signatures_config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppCoseSignaturesConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppCustomAuthQueryKey() {
  return ['app', '/app/custom_auth'] as const
}

export function getAppCustomAuthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.app.custom_auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.custom_auth.get>>['error'], null>,
>(options?: Parameters<typeof client.app.custom_auth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app.custom_auth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppCustomAuthQueryKey>
  >({
    queryKey: getAppCustomAuthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.custom_auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppCustomAuth<
  TData = Extract<Awaited<ReturnType<typeof client.app.custom_auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.custom_auth.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.app.custom_auth.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAppCustomAuthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.custom_auth.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppCustomAuthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppLogBlockingPrivateQueryKey(
  options: Parameters<typeof client.app.log.blocking.private.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/blocking/private', keyArgs] as const
}

export function getAppLogBlockingPrivateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.blocking.private.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.blocking.private.get>>['error'], null>,
>(options: Parameters<typeof client.app.log.blocking.private.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.blocking.private.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogBlockingPrivateQueryKey>
  >({
    queryKey: getAppLogBlockingPrivateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.blocking.private.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogBlockingPrivate<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.blocking.private.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.blocking.private.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.blocking.private.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogBlockingPrivateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.blocking.private.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppLogBlockingPrivateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAppLogBlockingPrivate<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.blocking.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogBlockingPrivateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppLogBlockingPrivateReceipt<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.blocking.private.receipt.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogBlockingPrivateReceiptMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppLogCoseSignedContent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.cose_signed_content.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogCoseSignedContentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppLogPrivateQueryKey(
  options: Parameters<typeof client.app.log.private.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private', keyArgs] as const
}

export function getAppLogPrivateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.app.log.private.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.get>>['error'], null>,
>(options: Parameters<typeof client.app.log.private.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app.log.private.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPrivateQueryKey>
  >({
    queryKey: getAppLogPrivateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.private.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPrivate<
  TData = Extract<Awaited<ReturnType<typeof client.app.log.private.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.app.log.private.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPrivateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppLogPrivateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAppLogPrivate<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.app.log.private.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.app.log.private.post>[0]
            options?: Parameters<typeof client.app.log.private.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogPrivateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAppLogPrivate<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppLogPrivateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppLogPrivateAdminOnly<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.admin_only.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogPrivateAdminOnlyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAppLogPrivateAll<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.all.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppLogPrivateAllMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppLogPrivateAnonymous<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.anonymous.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogPrivateAnonymousMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppLogPrivateAnonymousV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.anonymous.v2.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogPrivateAnonymousV2MutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppLogPrivateBackupQueryKey(
  options: Parameters<typeof client.app.log.private.backup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private/backup', keyArgs] as const
}

export function getAppLogPrivateBackupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.backup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.backup.get>>['error'], null>,
>(options: Parameters<typeof client.app.log.private.backup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app.log.private.backup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPrivateBackupQueryKey>
  >({
    queryKey: getAppLogPrivateBackupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.private.backup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPrivateBackup<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.backup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.backup.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.backup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPrivateBackupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.backup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppLogPrivateBackupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppLogPrivateCommittedQueryKey(
  options: Parameters<typeof client.app.log.private.committed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private/committed', keyArgs] as const
}

export function getAppLogPrivateCommittedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.committed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.committed.get>>['error'], null>,
>(options: Parameters<typeof client.app.log.private.committed.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.private.committed.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPrivateCommittedQueryKey>
  >({
    queryKey: getAppLogPrivateCommittedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.private.committed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPrivateCommitted<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.committed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.committed.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.committed.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPrivateCommittedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.committed.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppLogPrivateCommittedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppLogPrivateCountQueryKey() {
  return ['app', '/app/log/private/count'] as const
}

export function getAppLogPrivateCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.count.get>>['error'], null>,
>(options?: Parameters<typeof client.app.log.private.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app.log.private.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPrivateCountQueryKey>
  >({
    queryKey: getAppLogPrivateCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.private.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPrivateCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.private.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPrivateCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.private.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppLogPrivateCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppLogPrivateHistoricalQueryKey(
  options: Parameters<typeof client.app.log.private.historical.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private/historical', keyArgs] as const
}

export function getAppLogPrivateHistoricalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.historical.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.historical.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.app.log.private.historical.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.private.historical.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPrivateHistoricalQueryKey>
  >({
    queryKey: getAppLogPrivateHistoricalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.private.historical.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPrivateHistorical<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.historical.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.historical.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.historical.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPrivateHistoricalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.historical.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppLogPrivateHistoricalQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppLogPrivateHistoricalHandleQueryKey(
  options: Parameters<typeof client.app.log.private.historical.handle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private/historical/handle', keyArgs] as const
}

export function getAppLogPrivateHistoricalHandleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.historical.handle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.historical.handle.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.app.log.private.historical.handle.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.private.historical.handle.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPrivateHistoricalHandleQueryKey>
  >({
    queryKey: getAppLogPrivateHistoricalHandleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.private.historical.handle.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPrivateHistoricalHandle<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.historical.handle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.historical.handle.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.historical.handle.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPrivateHistoricalHandleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.historical.handle.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppLogPrivateHistoricalHandleQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppLogPrivateHistoricalSparseQueryKey(
  options: Parameters<typeof client.app.log.private.historical.sparse.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private/historical/sparse', keyArgs] as const
}

export function getAppLogPrivateHistoricalSparseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.historical.sparse.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.historical.sparse.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.app.log.private.historical.sparse.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.private.historical.sparse.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPrivateHistoricalSparseQueryKey>
  >({
    queryKey: getAppLogPrivateHistoricalSparseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.private.historical.sparse.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPrivateHistoricalSparse<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.historical.sparse.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.historical.sparse.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.historical.sparse.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPrivateHistoricalSparseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.historical.sparse.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppLogPrivateHistoricalSparseQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppLogPrivateHistoricalReceiptQueryKey(
  options: Parameters<typeof client.app.log.private.historical_receipt.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/private/historical_receipt', keyArgs] as const
}

export function getAppLogPrivateHistoricalReceiptQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.historical_receipt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.historical_receipt.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.app.log.private.historical_receipt.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.private.historical_receipt.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPrivateHistoricalReceiptQueryKey>
  >({
    queryKey: getAppLogPrivateHistoricalReceiptQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.private.historical_receipt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPrivateHistoricalReceipt<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.private.historical_receipt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.historical_receipt.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.private.historical_receipt.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPrivateHistoricalReceiptQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.private.historical_receipt.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppLogPrivateHistoricalReceiptQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAppLogPrivateInstallCommittedIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.install_committed_index.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogPrivateInstallCommittedIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppLogPrivateOptionalCommit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.optional_commit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogPrivateOptionalCommitMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppLogPrivatePrefixCert<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.prefix_cert.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogPrivatePrefixCertMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.app.log.private.raw_text>[0]) {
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
      const { data, error } = await client.app.log.private.raw_text(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppLogPrivateRawTextId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app.log.private.raw_text>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.app.log.private.raw_text>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogPrivateRawTextIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppLogPrivateUninstallCommittedIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.private.uninstall_committed_index.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogPrivateUninstallCommittedIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppLogPublicQueryKey(options: Parameters<typeof client.app.log.public.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public', keyArgs] as const
}

export function getAppLogPublicQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.app.log.public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.get>>['error'], null>,
>(options: Parameters<typeof client.app.log.public.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app.log.public.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPublicQueryKey>
  >({
    queryKey: getAppLogPublicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.public.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPublic<
  TData = Extract<Awaited<ReturnType<typeof client.app.log.public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.app.log.public.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPublicQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.public.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppLogPublicQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAppLogPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.app.log.public.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.app.log.public.post>[0]
            options?: Parameters<typeof client.app.log.public.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogPublicMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAppLogPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppLogPublicMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAppLogPublicAll<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.all.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppLogPublicAllMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppLogPublicBackupQueryKey(
  options: Parameters<typeof client.app.log.public.backup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public/backup', keyArgs] as const
}

export function getAppLogPublicBackupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.backup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.backup.get>>['error'], null>,
>(options: Parameters<typeof client.app.log.public.backup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app.log.public.backup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPublicBackupQueryKey>
  >({
    queryKey: getAppLogPublicBackupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.public.backup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPublicBackup<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.backup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.backup.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.backup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPublicBackupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.public.backup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppLogPublicBackupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppLogPublicCoseEndorsementsQueryKey(
  options?: Parameters<typeof client.app.log.public.cose_endorsements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public/cose_endorsements', keyArgs] as const
}

export function getAppLogPublicCoseEndorsementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.cose_endorsements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.cose_endorsements.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.app.log.public.cose_endorsements.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.public.cose_endorsements.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPublicCoseEndorsementsQueryKey>
  >({
    queryKey: getAppLogPublicCoseEndorsementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.public.cose_endorsements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPublicCoseEndorsements<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.cose_endorsements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.cose_endorsements.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.cose_endorsements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPublicCoseEndorsementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.public.cose_endorsements.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppLogPublicCoseEndorsementsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppLogPublicCoseReceiptQueryKey(
  options?: Parameters<typeof client.app.log.public.cose_receipt.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public/cose_receipt', keyArgs] as const
}

export function getAppLogPublicCoseReceiptQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.cose_receipt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.cose_receipt.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.app.log.public.cose_receipt.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.public.cose_receipt.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPublicCoseReceiptQueryKey>
  >({
    queryKey: getAppLogPublicCoseReceiptQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.public.cose_receipt.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPublicCoseReceipt<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.cose_receipt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.cose_receipt.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.cose_receipt.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPublicCoseReceiptQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.public.cose_receipt.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppLogPublicCoseReceiptQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppLogPublicCoseSignatureQueryKey(
  options?: Parameters<typeof client.app.log.public.cose_signature.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public/cose_signature', keyArgs] as const
}

export function getAppLogPublicCoseSignatureQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.cose_signature.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.cose_signature.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.app.log.public.cose_signature.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.public.cose_signature.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPublicCoseSignatureQueryKey>
  >({
    queryKey: getAppLogPublicCoseSignatureQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.public.cose_signature.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPublicCoseSignature<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.cose_signature.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.cose_signature.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.cose_signature.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPublicCoseSignatureQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.public.cose_signature.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppLogPublicCoseSignatureQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppLogPublicCountQueryKey() {
  return ['app', '/app/log/public/count'] as const
}

export function getAppLogPublicCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.count.get>>['error'], null>,
>(options?: Parameters<typeof client.app.log.public.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app.log.public.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPublicCountQueryKey>
  >({
    queryKey: getAppLogPublicCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.public.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPublicCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.public.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPublicCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.public.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppLogPublicCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppLogPublicHistoricalRangeQueryKey(
  options: Parameters<typeof client.app.log.public.historical.range.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public/historical/range', keyArgs] as const
}

export function getAppLogPublicHistoricalRangeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.historical.range.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.historical.range.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.app.log.public.historical.range.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.public.historical.range.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPublicHistoricalRangeQueryKey>
  >({
    queryKey: getAppLogPublicHistoricalRangeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.public.historical.range.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPublicHistoricalRange<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.historical.range.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.historical.range.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.historical.range.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPublicHistoricalRangeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.public.historical.range.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppLogPublicHistoricalRangeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppLogPublicHistoricalReceiptQueryKey(
  options: Parameters<typeof client.app.log.public.historical_receipt.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/log/public/historical_receipt', keyArgs] as const
}

export function getAppLogPublicHistoricalReceiptQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.historical_receipt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.historical_receipt.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.app.log.public.historical_receipt.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.public.historical_receipt.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPublicHistoricalReceiptQueryKey>
  >({
    queryKey: getAppLogPublicHistoricalReceiptQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.public.historical_receipt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPublicHistoricalReceipt<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.historical_receipt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.historical_receipt.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.historical_receipt.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPublicHistoricalReceiptQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.log.public.historical_receipt.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppLogPublicHistoricalReceiptQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppLogPublicTrustedKeysQueryKey() {
  return ['app', '/app/log/public/trusted_keys'] as const
}

export function getAppLogPublicTrustedKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.trusted_keys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.trusted_keys.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.app.log.public.trusted_keys.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.public.trusted_keys.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPublicTrustedKeysQueryKey>
  >({
    queryKey: getAppLogPublicTrustedKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.public.trusted_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPublicTrustedKeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.trusted_keys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.trusted_keys.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.trusted_keys.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPublicTrustedKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.public.trusted_keys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppLogPublicTrustedKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppLogPublicVerifyCoseReceiptQueryKey() {
  return ['app', '/app/log/public/verify_cose_receipt'] as const
}

export function getAppLogPublicVerifyCoseReceiptQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.verify_cose_receipt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.verify_cose_receipt.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.app.log.public.verify_cose_receipt.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.public.verify_cose_receipt.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogPublicVerifyCoseReceiptQueryKey>
  >({
    queryKey: getAppLogPublicVerifyCoseReceiptQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.public.verify_cose_receipt.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogPublicVerifyCoseReceipt<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.public.verify_cose_receipt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.public.verify_cose_receipt.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.public.verify_cose_receipt.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogPublicVerifyCoseReceiptQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.public.verify_cose_receipt.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppLogPublicVerifyCoseReceiptQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppLogRequestQueryQueryKey() {
  return ['app', '/app/log/request_query'] as const
}

export function getAppLogRequestQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.request_query.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.request_query.get>>['error'], null>,
>(options?: Parameters<typeof client.app.log.request_query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app.log.request_query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogRequestQueryQueryKey>
  >({
    queryKey: getAppLogRequestQueryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.request_query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogRequestQuery<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.request_query.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.request_query.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.request_query.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogRequestQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.request_query.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppLogRequestQueryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAppLogSignedStatement<
  TError = Exclude<Awaited<ReturnType<typeof client.app.log.signed_statement.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppLogSignedStatementMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppLogTransparentStatementQueryKey() {
  return ['app', '/app/log/transparent_statement'] as const
}

export function getAppLogTransparentStatementQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.transparent_statement.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.transparent_statement.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.app.log.transparent_statement.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.app.log.transparent_statement.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppLogTransparentStatementQueryKey>
  >({
    queryKey: getAppLogTransparentStatementQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.log.transparent_statement.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppLogTransparentStatement<
  TData = Extract<
    Awaited<ReturnType<typeof client.app.log.transparent_statement.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.app.log.transparent_statement.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.app.log.transparent_statement.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppLogTransparentStatementQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.log.transparent_statement.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppLogTransparentStatementQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAppMultiAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.app.multi_auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.app.multi_auth.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.app.multi_auth.post>[0]
            options?: Parameters<typeof client.app.multi_auth.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppMultiAuthMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppReceiptQueryKey(options: Parameters<typeof client.app.receipt.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/receipt', keyArgs] as const
}

export function getAppReceiptQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.app.receipt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.receipt.get>>['error'], null>,
>(options: Parameters<typeof client.app.receipt.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app.receipt.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppReceiptQueryKey>
  >({
    queryKey: getAppReceiptQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.receipt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppReceipt<
  TData = Extract<Awaited<ReturnType<typeof client.app.receipt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.receipt.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.app.receipt.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAppReceiptQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.receipt.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppReceiptQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppReceiptCoseQueryKey(
  options: Parameters<typeof client.app.receipt.cose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/receipt/cose', keyArgs] as const
}

export function getAppReceiptCoseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.app.receipt.cose.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.receipt.cose.get>>['error'], null>,
>(options: Parameters<typeof client.app.receipt.cose.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app.receipt.cose.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppReceiptCoseQueryKey>
  >({
    queryKey: getAppReceiptCoseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.receipt.cose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppReceiptCose<
  TData = Extract<Awaited<ReturnType<typeof client.app.receipt.cose.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.receipt.cose.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.app.receipt.cose.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAppReceiptCoseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.receipt.cose.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppReceiptCoseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppTxQueryKey(options: Parameters<typeof client.app.tx.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/tx', keyArgs] as const
}

export function getAppTxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.app.tx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.tx.get>>['error'], null>,
>(options: Parameters<typeof client.app.tx.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app.tx.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppTxQueryKey>
  >({
    queryKey: getAppTxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app.tx.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppTx<
  TData = Extract<Awaited<ReturnType<typeof client.app.tx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.tx.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.app.tx.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAppTxQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.app.tx.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppTxQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
