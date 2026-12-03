import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getSecretsKey() {
  return ['secrets'] as const
}

export function getSecretsQueryKey() {
  return ['secrets', '/secrets'] as const
}

export function getSecretsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(options?: Parameters<typeof client.secrets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsQueryKey>
  >({
    queryKey: getSecretsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSecrets<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSecretsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secrets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSecretsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSecretsMutationKey() {
  return ['secrets', '/secrets', 'POST'] as const
}

export function getPostSecretsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.secrets.post>[0]
      options?: Parameters<typeof client.secrets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.secrets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.secrets.post>[0]
            options?: Parameters<typeof client.secrets.post>[1]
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
    const mutationDefaults = getPostSecretsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSecretsFindByLabelsQueryKey() {
  return ['secrets', '/secrets/find_by_labels'] as const
}

export function getSecretsFindByLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.secrets.find_by_labels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.find_by_labels.get>>['error'], null>,
>(options?: Parameters<typeof client.secrets.find_by_labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.find_by_labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsFindByLabelsQueryKey>
  >({
    queryKey: getSecretsFindByLabelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secrets.find_by_labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSecretsFindByLabels<
  TData = Extract<
    Awaited<ReturnType<typeof client.secrets.find_by_labels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.find_by_labels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.secrets.find_by_labels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSecretsFindByLabelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secrets.find_by_labels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSecretsFindByLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSecretsIdQueryKey(params: Parameters<typeof client.secrets>[0]) {
  return ['secrets', '/secrets/{id}', params] as const
}

export function getSecretsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.secrets>[0],
  options?: Parameters<ReturnType<typeof client.secrets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsIdQueryKey>
  >({
    queryKey: getSecretsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .secrets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSecretsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.secrets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSecretsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.secrets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSecretsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutSecretsIdMutationKey() {
  return ['secrets', '/secrets/{id}', 'PUT'] as const
}

export function getPutSecretsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.secrets>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.secrets>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.secrets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.secrets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSecretsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSecretsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.secrets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.secrets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.secrets>['put']>[1]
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
    const mutationDefaults = getPutSecretsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSecretsIdMutationKey() {
  return ['secrets', '/secrets/{id}', 'DELETE'] as const
}

export function getDeleteSecretsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.secrets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.secrets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.secrets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSecretsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSecretsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.secrets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.secrets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.secrets>['delete']>[1]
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
    const mutationDefaults = getDeleteSecretsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSecretsIdDecryptQueryKey(params: Parameters<typeof client.secrets>[0]) {
  return ['secrets', '/secrets/{id}/decrypt', params] as const
}

export function getSecretsIdDecryptQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['decrypt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['decrypt']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets>[0],
  options?: Parameters<ReturnType<typeof client.secrets>['decrypt']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secrets>['decrypt']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsIdDecryptQueryKey>
  >({
    queryKey: getSecretsIdDecryptQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .secrets(params)
        .decrypt.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSecretsIdDecrypt<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['decrypt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['decrypt']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.secrets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets>['decrypt']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSecretsIdDecryptQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.secrets>['decrypt']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSecretsIdDecryptQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
