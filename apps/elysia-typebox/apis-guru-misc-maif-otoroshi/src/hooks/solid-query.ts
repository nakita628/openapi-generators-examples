import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getApiApikeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.apikeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apikeys.get>>['error'], null>,
>(options?: Parameters<typeof client.api.apikeys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.apikeys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiApikeysQueryKey>
  >({
    queryKey: getApiApikeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.apikeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiApikeys<
  TData = Extract<Awaited<ReturnType<typeof client.api.apikeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apikeys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.apikeys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiApikeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.apikeys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiApikeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAuthsQueryKey() {
  return ['api', '/api/auths'] as const
}

export function getApiAuthsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.auths.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auths.get>>['error'], null>,
>(options?: Parameters<typeof client.api.auths.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.auths.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthsQueryKey>
  >({
    queryKey: getApiAuthsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auths.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAuths<
  TData = Extract<Awaited<ReturnType<typeof client.api.auths.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auths.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.auths.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiAuthsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auths.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAuthsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiAuths<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auths.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.auths.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.auths.post>[0]
            options?: Parameters<typeof client.api.auths.post>[1]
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
    const mutationDefaults = getPostApiAuthsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAuthsIdQueryKey(params: Parameters<typeof client.api.auths>[0]) {
  return ['api', '/api/auths/{id}', params] as const
}

export function getApiAuthsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.auths>[0],
  options?: Parameters<ReturnType<typeof client.api.auths>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthsIdQueryKey>
  >({
    queryKey: getApiAuthsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .auths(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAuthsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.auths>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAuthsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.auths>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAuthsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiAuthsIdMutationKey() {
  return ['api', '/api/auths/{id}', 'PUT'] as const
}

export function getPutApiAuthsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.auths>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.auths>[0]) {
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
      const { data, error } = await client.api.auths(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAuthsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.auths>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.auths>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiAuthsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.auths>[0]) {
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
      const { data, error } = await client.api.auths(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAuthsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auths>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.auths>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiAuthsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.auths>[0]) {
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
      const { data, error } = await client.api.auths(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiAuthsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auths>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.auths>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiAuthsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCertificatesQueryKey() {
  return ['api', '/api/certificates'] as const
}

export function getApiCertificatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.certificates.get>>['error'], null>,
>(options?: Parameters<typeof client.api.certificates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.certificates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCertificatesQueryKey>
  >({
    queryKey: getApiCertificatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.certificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCertificates<
  TData = Extract<Awaited<ReturnType<typeof client.api.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.certificates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.certificates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiCertificatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.certificates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCertificatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiCertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCertificatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCertificatesIdQueryKey(
  params: Parameters<typeof client.api.certificates>[0],
) {
  return ['api', '/api/certificates/{id}', params] as const
}

export function getApiCertificatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.certificates>[0],
  options?: Parameters<ReturnType<typeof client.api.certificates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCertificatesIdQueryKey>
  >({
    queryKey: getApiCertificatesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .certificates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCertificatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.certificates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCertificatesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.certificates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCertificatesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.api.certificates>[0]) {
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
      const { data, error } = await client.api.certificates(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.certificates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCertificatesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.certificates>[0]) {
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
      const { data, error } = await client.api.certificates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.certificates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCertificatesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.certificates>[0]) {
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
      const { data, error } = await client.api.certificates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiCertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.certificates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiCertificatesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiClientValidatorsQueryKey() {
  return ['api', '/api/client-validators'] as const
}

export function getApiClientValidatorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['client-validators']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClientValidatorsQueryKey>
  >({
    queryKey: getApiClientValidatorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['client-validators'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiClientValidators<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiClientValidatorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['client-validators']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClientValidatorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiClientValidators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['client-validators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiClientValidatorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiClientValidatorsIdQueryKey(
  params: Parameters<(typeof client.api)['client-validators']>[0],
) {
  return ['api', '/api/client-validators/{id}', params] as const
}

export function getApiClientValidatorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['client-validators']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClientValidatorsIdQueryKey>
  >({
    queryKey: getApiClientValidatorsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['client-validators'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiClientValidatorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['client-validators']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiClientValidatorsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClientValidatorsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['client-validators']>[0]) {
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
      const { data, error } = await client.api['client-validators'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiClientValidatorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['client-validators']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiClientValidatorsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['client-validators']>[0]) {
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
      const { data, error } = await client.api['client-validators'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiClientValidatorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['client-validators']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiClientValidatorsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['client-validators']>[0]) {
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
      const { data, error } = await client.api['client-validators'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiClientValidatorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['client-validators']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiClientValidatorsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiDataExporterConfigsQueryKey() {
  return ['api', '/api/data-exporter-configs'] as const
}

export function getApiDataExporterConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['data-exporter-configs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataExporterConfigsQueryKey>
  >({
    queryKey: getApiDataExporterConfigsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['data-exporter-configs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiDataExporterConfigs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiDataExporterConfigsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['data-exporter-configs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiDataExporterConfigsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiDataExporterConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiDataExporterConfigsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutApiDataExporterConfigsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiDataExporterConfigsBulkMutationOptions<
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

export function createPostApiDataExporterConfigsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiDataExporterConfigsBulkMutationOptions<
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

export function createDeleteApiDataExporterConfigsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiDataExporterConfigsBulkMutationOptions<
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

export function createPatchApiDataExporterConfigsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiDataExporterConfigsBulkMutationOptions<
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

export function getApiDataExporterConfigsTemplateQueryKey(
  options?: Parameters<(typeof client.api)['data-exporter-configs']['_template']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/data-exporter-configs/_template', keyArgs] as const
}

export function getApiDataExporterConfigsTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['data-exporter-configs']['_template']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataExporterConfigsTemplateQueryKey>
  >({
    queryKey: getApiDataExporterConfigsTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['data-exporter-configs']._template.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiDataExporterConfigsTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiDataExporterConfigsTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['data-exporter-configs']['_template']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiDataExporterConfigsTemplateQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiDataExporterConfigsDataExporterConfigIdQueryKey(
  params: Parameters<(typeof client.api)['data-exporter-configs']>[0],
) {
  return ['api', '/api/data-exporter-configs/{dataExporterConfigId}', params] as const
}

export function getApiDataExporterConfigsDataExporterConfigIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['data-exporter-configs']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataExporterConfigsDataExporterConfigIdQueryKey>
  >({
    queryKey: getApiDataExporterConfigsDataExporterConfigIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['data-exporter-configs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiDataExporterConfigsDataExporterConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['data-exporter-configs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiDataExporterConfigsDataExporterConfigIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiDataExporterConfigsDataExporterConfigIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['data-exporter-configs']>[0]) {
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
      const { data, error } = await client.api['data-exporter-configs'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiDataExporterConfigsDataExporterConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['data-exporter-configs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiDataExporterConfigsDataExporterConfigIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['data-exporter-configs']>[0]) {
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
      const { data, error } = await client.api['data-exporter-configs'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiDataExporterConfigsDataExporterConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['data-exporter-configs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiDataExporterConfigsDataExporterConfigIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['data-exporter-configs']>[0]) {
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
      const { data, error } = await client.api['data-exporter-configs'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiDataExporterConfigsDataExporterConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['data-exporter-configs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiDataExporterConfigsDataExporterConfigIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiGlobalconfigQueryKey() {
  return ['api', '/api/globalconfig'] as const
}

export function getApiGlobalconfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.globalconfig.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.globalconfig.get>>['error'], null>,
>(options?: Parameters<typeof client.api.globalconfig.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.globalconfig.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiGlobalconfigQueryKey>
  >({
    queryKey: getApiGlobalconfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.globalconfig.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiGlobalconfig<
  TData = Extract<Awaited<ReturnType<typeof client.api.globalconfig.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.globalconfig.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.globalconfig.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiGlobalconfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.globalconfig.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiGlobalconfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutApiGlobalconfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.globalconfig.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.globalconfig.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.globalconfig.put>[0]
            options?: Parameters<typeof client.api.globalconfig.put>[1]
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
    const mutationDefaults = getPutApiGlobalconfigMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchApiGlobalconfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.globalconfig.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiGlobalconfigMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiGroupsQueryKey() {
  return ['api', '/api/groups'] as const
}

export function getApiGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.api.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiGroupsQueryKey>
  >({
    queryKey: getApiGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiGroups<
  TData = Extract<Awaited<ReturnType<typeof client.api.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.groups.post>[0]
            options?: Parameters<typeof client.api.groups.post>[1]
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
    const mutationDefaults = getPostApiGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiGroupsGroupIdApikeysQueryKey(
  params: Parameters<typeof client.api.groups>[0],
) {
  return ['api', '/api/groups/{groupId}/apikeys', params] as const
}

export function getApiGroupsGroupIdApikeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  options?: Parameters<ReturnType<typeof client.api.groups>['apikeys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGroupsGroupIdApikeysQueryKey>
  >({
    queryKey: getApiGroupsGroupIdApikeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .groups(params)
        .apikeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiGroupsGroupIdApikeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGroupsGroupIdApikeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.groups>['apikeys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiGroupsGroupIdApikeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.groups>[0]) {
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
      const { data, error } = await client.api.groups(params).apikeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiGroupsGroupIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiGroupsGroupIdApikeysMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiGroupsGroupIdApikeysClientIdQueryKey(
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
) {
  return ['api', '/api/groups/{groupId}/apikeys/{clientId}', params, params2] as const
}

export function getApiGroupsGroupIdApikeysClientIdQueryOptions<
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
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGroupsGroupIdApikeysClientIdQueryKey>
  >({
    queryKey: getApiGroupsGroupIdApikeysClientIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .groups(params)
        .apikeys(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiGroupsGroupIdApikeysClientId<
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
  params: () => Parameters<typeof client.api.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGroupsGroupIdApikeysClientIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiGroupsGroupIdApikeysClientIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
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
      const { data, error } = await client.api.groups(params).apikeys(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiGroupsGroupIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiGroupsGroupIdApikeysClientIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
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
      const { data, error } = await client.api.groups(params).apikeys(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiGroupsGroupIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiGroupsGroupIdApikeysClientIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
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
      const { data, error } = await client.api.groups(params).apikeys(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiGroupsGroupIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiGroupsGroupIdApikeysClientIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiGroupsGroupIdApikeysClientIdQuotasQueryKey(
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
) {
  return ['api', '/api/groups/{groupId}/apikeys/{clientId}/quotas', params, params2] as const
}

export function getApiGroupsGroupIdApikeysClientIdQuotasQueryOptions<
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
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGroupsGroupIdApikeysClientIdQuotasQueryKey>
  >({
    queryKey: getApiGroupsGroupIdApikeysClientIdQuotasQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .groups(params)
        .apikeys(params2)
        .quotas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiGroupsGroupIdApikeysClientIdQuotas<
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
  params: () => Parameters<typeof client.api.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiGroupsGroupIdApikeysClientIdQuotasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiGroupsGroupIdApikeysClientIdQuotasQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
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
        .groups(params)
        .apikeys(params2)
        .quotas.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiGroupsGroupIdApikeysClientIdQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiGroupsGroupIdApikeysClientIdQuotasMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiGroupsServiceGroupIdQueryKey(
  params: Parameters<typeof client.api.groups>[0],
) {
  return ['api', '/api/groups/{serviceGroupId}', params] as const
}

export function getApiGroupsServiceGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.groups>[0],
  options?: Parameters<ReturnType<typeof client.api.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGroupsServiceGroupIdQueryKey>
  >({
    queryKey: getApiGroupsServiceGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiGroupsServiceGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGroupsServiceGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiGroupsServiceGroupIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiGroupsServiceGroupIdMutationKey() {
  return ['api', '/api/groups/{serviceGroupId}', 'PUT'] as const
}

export function getPutApiGroupsServiceGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.groups>[0]) {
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
      const { data, error } = await client.api.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiGroupsServiceGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiGroupsServiceGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.groups>[0]) {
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
      const { data, error } = await client.api.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiGroupsServiceGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiGroupsServiceGroupIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.groups>[0]) {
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
      const { data, error } = await client.api.groups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiGroupsServiceGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiGroupsServiceGroupIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiGroupsServiceGroupIdServicesQueryKey(
  params: Parameters<typeof client.api.groups>[0],
) {
  return ['api', '/api/groups/{serviceGroupId}/services', params] as const
}

export function getApiGroupsServiceGroupIdServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  options?: Parameters<ReturnType<typeof client.api.groups>['services']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGroupsServiceGroupIdServicesQueryKey>
  >({
    queryKey: getApiGroupsServiceGroupIdServicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .groups(params)
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiGroupsServiceGroupIdServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGroupsServiceGroupIdServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.groups>['services']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiGroupsServiceGroupIdServicesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.import.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.import.post>[0]
            options?: Parameters<typeof client.api.import.post>[1]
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
    const mutationDefaults = getPostApiImportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiLiveQueryKey() {
  return ['api', '/api/live'] as const
}

export function getApiLiveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.live.get>>['error'], null>,
>(options?: Parameters<typeof client.api.live.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.live.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLiveQueryKey>
  >({
    queryKey: getApiLiveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.live.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiLive<
  TData = Extract<Awaited<ReturnType<typeof client.api.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.live.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.live.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiLiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.live.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiLiveIdQueryKey(params: Parameters<typeof client.api.live>[0]) {
  return ['api', '/api/live/{id}', params] as const
}

export function getApiLiveIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.live>[0],
  options?: Parameters<ReturnType<typeof client.api.live>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLiveIdQueryKey>
  >({
    queryKey: getApiLiveIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .live(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiLiveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.live>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLiveIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.live>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLiveIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiOtoroshiJsonQueryKey() {
  return ['api', '/api/otoroshi.json'] as const
}

export function getApiOtoroshiJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api)['otoroshi.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOtoroshiJsonQueryKey>
  >({
    queryKey: getApiOtoroshiJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['otoroshi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiOtoroshiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiOtoroshiJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['otoroshi.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOtoroshiJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiOtoroshiJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['otoroshi.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOtoroshiJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiScriptsQueryKey() {
  return ['api', '/api/scripts'] as const
}

export function getApiScriptsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.scripts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.scripts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.scripts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiScriptsQueryKey>
  >({
    queryKey: getApiScriptsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.scripts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiScripts<
  TData = Extract<Awaited<ReturnType<typeof client.api.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.scripts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.scripts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiScriptsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.scripts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiScriptsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiScripts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.scripts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.scripts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.scripts.post>[0]
            options?: Parameters<typeof client.api.scripts.post>[1]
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
    const mutationDefaults = getPostApiScriptsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiScriptsCompile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.scripts._compile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiScriptsCompileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiScriptsScriptIdQueryKey(params: Parameters<typeof client.api.scripts>[0]) {
  return ['api', '/api/scripts/{scriptId}', params] as const
}

export function getApiScriptsScriptIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.scripts>[0],
  options?: Parameters<ReturnType<typeof client.api.scripts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiScriptsScriptIdQueryKey>
  >({
    queryKey: getApiScriptsScriptIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .scripts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiScriptsScriptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.scripts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiScriptsScriptIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.scripts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiScriptsScriptIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.scripts>[0]) {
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
      const { data, error } = await client.api.scripts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiScriptsScriptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.scripts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiScriptsScriptIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.scripts>[0]) {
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
      const { data, error } = await client.api.scripts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiScriptsScriptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.scripts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiScriptsScriptIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.scripts>[0]) {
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
      const { data, error } = await client.api.scripts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiScriptsScriptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.scripts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiScriptsScriptIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiServicesQueryKey() {
  return ['api', '/api/services'] as const
}

export function getApiServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.services.get>>['error'], null>,
>(options?: Parameters<typeof client.api.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiServicesQueryKey>
  >({
    queryKey: getApiServicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiServices<
  TData = Extract<Awaited<ReturnType<typeof client.api.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.services.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.services.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.services.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiServicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiServices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.services.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.services.post>[0]
            options?: Parameters<typeof client.api.services.post>[1]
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
    const mutationDefaults = getPostApiServicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiServicesServiceIdQueryKey(params: Parameters<typeof client.api.services>[0]) {
  return ['api', '/api/services/{serviceId}', params] as const
}

export function getApiServicesServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: Parameters<ReturnType<typeof client.api.services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServicesServiceIdQueryKey>
  >({
    queryKey: getApiServicesServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiServicesServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.services>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiServicesServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.services>[0]) {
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
      const { data, error } = await client.api.services(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiServicesServiceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.services>[0]) {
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
      const { data, error } = await client.api.services(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiServicesServiceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.services>[0]) {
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
      const { data, error } = await client.api.services(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiServicesServiceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiServicesServiceIdApikeysQueryKey(
  params: Parameters<typeof client.api.services>[0],
) {
  return ['api', '/api/services/{serviceId}/apikeys', params] as const
}

export function getApiServicesServiceIdApikeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: Parameters<ReturnType<typeof client.api.services>['apikeys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServicesServiceIdApikeysQueryKey>
  >({
    queryKey: getApiServicesServiceIdApikeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .services(params)
        .apikeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiServicesServiceIdApikeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiServicesServiceIdApikeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.services>['apikeys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiServicesServiceIdApikeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.services>[0]) {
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
      const { data, error } = await client.api.services(params).apikeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiServicesServiceIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiServicesServiceIdApikeysMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiServicesServiceIdApikeysClientIdQueryKey(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
) {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}', params, params2] as const
}

export function getApiServicesServiceIdApikeysClientIdQueryOptions<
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
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServicesServiceIdApikeysClientIdQueryKey>
  >({
    queryKey: getApiServicesServiceIdApikeysClientIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .services(params)
        .apikeys(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiServicesServiceIdApikeysClientId<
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
  params: () => Parameters<typeof client.api.services>[0],
  params2: () => Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiServicesServiceIdApikeysClientIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiServicesServiceIdApikeysClientIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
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
      const { data, error } = await client.api.services(params).apikeys(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiServicesServiceIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  params2: () => Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiServicesServiceIdApikeysClientIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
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
        .services(params)
        .apikeys(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiServicesServiceIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  params2: () => Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiServicesServiceIdApikeysClientIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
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
        .services(params)
        .apikeys(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiServicesServiceIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  params2: () => Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiServicesServiceIdApikeysClientIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiServicesServiceIdApikeysClientIdGroupQueryKey(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
) {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}/group', params, params2] as const
}

export function getApiServicesServiceIdApikeysClientIdGroupQueryOptions<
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
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServicesServiceIdApikeysClientIdGroupQueryKey>
  >({
    queryKey: getApiServicesServiceIdApikeysClientIdGroupQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .services(params)
        .apikeys(params2)
        .group.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiServicesServiceIdApikeysClientIdGroup<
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
  params: () => Parameters<typeof client.api.services>[0],
  params2: () => Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiServicesServiceIdApikeysClientIdGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiServicesServiceIdApikeysClientIdGroupQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiServicesServiceIdApikeysClientIdQuotasQueryKey(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
) {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}/quotas', params, params2] as const
}

export function getApiServicesServiceIdApikeysClientIdQuotasQueryOptions<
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
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServicesServiceIdApikeysClientIdQuotasQueryKey>
  >({
    queryKey: getApiServicesServiceIdApikeysClientIdQuotasQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .services(params)
        .apikeys(params2)
        .quotas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiServicesServiceIdApikeysClientIdQuotas<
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
  params: () => Parameters<typeof client.api.services>[0],
  params2: () => Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiServicesServiceIdApikeysClientIdQuotasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiServicesServiceIdApikeysClientIdQuotasQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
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
        .services(params)
        .apikeys(params2)
        .quotas.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiServicesServiceIdApikeysClientIdQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  params2: () => Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiServicesServiceIdApikeysClientIdQuotasMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiServicesServiceIdTargetsQueryKey(
  params: Parameters<typeof client.api.services>[0],
) {
  return ['api', '/api/services/{serviceId}/targets', params] as const
}

export function getApiServicesServiceIdTargetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: Parameters<ReturnType<typeof client.api.services>['targets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServicesServiceIdTargetsQueryKey>
  >({
    queryKey: getApiServicesServiceIdTargetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .services(params)
        .targets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiServicesServiceIdTargets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiServicesServiceIdTargetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.services>['targets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiServicesServiceIdTargetsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.services>[0]) {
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
      const { data, error } = await client.api.services(params).targets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiServicesServiceIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiServicesServiceIdTargetsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.services>[0]) {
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
      const { data, error } = await client.api.services(params).targets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiServicesServiceIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiServicesServiceIdTargetsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.services>[0]) {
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
      const { data, error } = await client.api.services(params).targets.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiServicesServiceIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiServicesServiceIdTargetsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiServicesServiceIdTemplateQueryKey(
  params: Parameters<typeof client.api.services>[0],
) {
  return ['api', '/api/services/{serviceId}/template', params] as const
}

export function getApiServicesServiceIdTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: Parameters<ReturnType<typeof client.api.services>['template']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServicesServiceIdTemplateQueryKey>
  >({
    queryKey: getApiServicesServiceIdTemplateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .services(params)
        .template.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiServicesServiceIdTemplate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiServicesServiceIdTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.services>['template']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiServicesServiceIdTemplateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.services>[0]) {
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
      const { data, error } = await client.api.services(params).template.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiServicesServiceIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiServicesServiceIdTemplateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.services>[0]) {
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
      const { data, error } = await client.api.services(params).template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiServicesServiceIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiServicesServiceIdTemplateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.services>[0]) {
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
      const { data, error } = await client.api.services(params).template.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiServicesServiceIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiServicesServiceIdTemplateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiSnowmonkeyStart<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey._start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSnowmonkeyStartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiSnowmonkeyStop<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey._stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSnowmonkeyStopMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSnowmonkeyConfigQueryKey() {
  return ['api', '/api/snowmonkey/config'] as const
}

export function getApiSnowmonkeyConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>['error'], null>,
>(options?: Parameters<typeof client.api.snowmonkey.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSnowmonkeyConfigQueryKey>
  >({
    queryKey: getApiSnowmonkeyConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.snowmonkey.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiSnowmonkeyConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSnowmonkeyConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.snowmonkey.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSnowmonkeyConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutApiSnowmonkeyConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.config.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiSnowmonkeyConfigMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchApiSnowmonkeyConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.config.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiSnowmonkeyConfigMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSnowmonkeyOutagesQueryKey() {
  return ['api', '/api/snowmonkey/outages'] as const
}

export function getApiSnowmonkeyOutagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.snowmonkey.outages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSnowmonkeyOutagesQueryKey>
  >({
    queryKey: getApiSnowmonkeyOutagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.snowmonkey.outages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiSnowmonkeyOutages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSnowmonkeyOutagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.snowmonkey.outages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSnowmonkeyOutagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDeleteApiSnowmonkeyOutages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.outages.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiSnowmonkeyOutagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiVerifiersQueryKey() {
  return ['api', '/api/verifiers'] as const
}

export function getApiVerifiersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.verifiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.verifiers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.verifiers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.verifiers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiVerifiersQueryKey>
  >({
    queryKey: getApiVerifiersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.verifiers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiVerifiers<
  TData = Extract<Awaited<ReturnType<typeof client.api.verifiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.verifiers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.verifiers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiVerifiersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.verifiers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiVerifiersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiVerifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.verifiers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.verifiers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.verifiers.post>[0]
            options?: Parameters<typeof client.api.verifiers.post>[1]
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
    const mutationDefaults = getPostApiVerifiersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiVerifiersVerifierIdQueryKey(
  params: Parameters<typeof client.api.verifiers>[0],
) {
  return ['api', '/api/verifiers/{verifierId}', params] as const
}

export function getApiVerifiersVerifierIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.verifiers>[0],
  options?: Parameters<ReturnType<typeof client.api.verifiers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiVerifiersVerifierIdQueryKey>
  >({
    queryKey: getApiVerifiersVerifierIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .verifiers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiVerifiersVerifierId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.verifiers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiVerifiersVerifierIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.verifiers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiVerifiersVerifierIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.verifiers>[0]) {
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
      const { data, error } = await client.api.verifiers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiVerifiersVerifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.verifiers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiVerifiersVerifierIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.verifiers>[0]) {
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
      const { data, error } = await client.api.verifiers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiVerifiersVerifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.verifiers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiVerifiersVerifierIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.verifiers>[0]) {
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
      const { data, error } = await client.api.verifiers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiVerifiersVerifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.verifiers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiVerifiersVerifierIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLinesQueryKey() {
  return ['lines', '/lines'] as const
}

export function getLinesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lines.get>>['error'], null>,
>(options?: Parameters<typeof client.lines.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLinesQueryKey>
  >({
    queryKey: getLinesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLines<
  TData = Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lines.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLinesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lines.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLinesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLinesLineServicesQueryKey(params: Parameters<typeof client.lines>[0]) {
  return ['lines', '/lines/{line}/services', params] as const
}

export function getLinesLineServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lines>[0],
  options?: Parameters<ReturnType<typeof client.lines>['services']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLinesLineServicesQueryKey>
  >({
    queryKey: getLinesLineServicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lines(params)
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLinesLineServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lines>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLinesLineServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lines>['services']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLinesLineServicesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getNewApikeyQueryKey() {
  return ['new', '/new/apikey'] as const
}

export function getNewApikeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.new.apikey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.new.apikey.get>>['error'], null>,
>(options?: Parameters<typeof client.new.apikey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.new.apikey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNewApikeyQueryKey>
  >({
    queryKey: getNewApikeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.new.apikey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNewApikey<
  TData = Extract<Awaited<ReturnType<typeof client.new.apikey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.new.apikey.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.new.apikey.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNewApikeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.new.apikey.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNewApikeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNewGroupQueryKey() {
  return ['new', '/new/group'] as const
}

export function getNewGroupQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.new.group.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.new.group.get>>['error'], null>,
>(options?: Parameters<typeof client.new.group.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.new.group.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNewGroupQueryKey>
  >({
    queryKey: getNewGroupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.new.group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNewGroup<
  TData = Extract<Awaited<ReturnType<typeof client.new.group.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.new.group.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.new.group.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNewGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.new.group.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNewGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNewServiceQueryKey() {
  return ['new', '/new/service'] as const
}

export function getNewServiceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.new.service.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.new.service.get>>['error'], null>,
>(options?: Parameters<typeof client.new.service.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.new.service.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNewServiceQueryKey>
  >({
    queryKey: getNewServiceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.new.service.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNewService<
  TData = Extract<Awaited<ReturnType<typeof client.new.service.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.new.service.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.new.service.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNewServiceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.new.service.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNewServiceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
