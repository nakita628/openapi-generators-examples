import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getApisBatchV1IndexQueryKey() {
  return ['apis', '/apis/batch/v1/'] as const
}

export function getApisBatchV1IndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.batch.v1.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1IndexQueryKey>
  >({
    queryKey: getApisBatchV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1Index<
  TData = Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisBatchV1IndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApisBatchV1CronjobsQueryKey() {
  return ['apis', '/apis/batch/v1/cronjobs'] as const
}

export function getApisBatchV1CronjobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.batch.v1.cronjobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1CronjobsQueryKey>
  >({
    queryKey: getApisBatchV1CronjobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.cronjobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1Cronjobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1CronjobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.cronjobs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisBatchV1CronjobsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApisBatchV1JobsQueryKey() {
  return ['apis', '/apis/batch/v1/jobs'] as const
}

export function getApisBatchV1JobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.batch.v1.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1JobsQueryKey>
  >({
    queryKey: getApisBatchV1JobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1Jobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1JobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.jobs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisBatchV1JobsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApisBatchV1NamespacesNamespaceCronjobsQueryKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs', params, keyArgs] as const
}

export function getApisBatchV1NamespacesNamespaceCronjobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsQueryKey>
  >({
    queryKey: getApisBatchV1NamespacesNamespaceCronjobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1NamespacesNamespaceCronjobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisBatchV1NamespacesNamespaceCronjobsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApisBatchV1NamespacesNamespaceCronjobsMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs', 'POST'] as const
}

export function getPostApisBatchV1NamespacesNamespaceCronjobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.batch.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisBatchV1NamespacesNamespaceCronjobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApisBatchV1NamespacesNamespaceCronjobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApisBatchV1NamespacesNamespaceCronjobsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApisBatchV1NamespacesNamespaceCronjobsMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs', 'DELETE'] as const
}

export function getDeleteApisBatchV1NamespacesNamespaceCronjobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.batch.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisBatchV1NamespacesNamespaceCronjobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApisBatchV1NamespacesNamespaceCronjobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApisBatchV1NamespacesNamespaceCronjobsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApisBatchV1NamespacesNamespaceCronjobsNameQueryKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}', params, params2] as const
}

export function getApisBatchV1NamespacesNamespaceCronjobsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsNameQueryKey>
  >({
    queryKey: getApisBatchV1NamespacesNamespaceCronjobsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1NamespacesNamespaceCronjobsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisBatchV1NamespacesNamespaceCronjobsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutApisBatchV1NamespacesNamespaceCronjobsNameMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}', 'PUT'] as const
}

export function getPutApisBatchV1NamespacesNamespaceCronjobsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisBatchV1NamespacesNamespaceCronjobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApisBatchV1NamespacesNamespaceCronjobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApisBatchV1NamespacesNamespaceCronjobsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApisBatchV1NamespacesNamespaceCronjobsNameMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}', 'DELETE'] as const
}

export function getDeleteApisBatchV1NamespacesNamespaceCronjobsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisBatchV1NamespacesNamespaceCronjobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApisBatchV1NamespacesNamespaceCronjobsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApisBatchV1NamespacesNamespaceCronjobsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchApisBatchV1NamespacesNamespaceCronjobsNameMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}', 'PATCH'] as const
}

export function getPatchApisBatchV1NamespacesNamespaceCronjobsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisBatchV1NamespacesNamespaceCronjobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApisBatchV1NamespacesNamespaceCronjobsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApisBatchV1NamespacesNamespaceCronjobsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return [
    'apis',
    '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}/status',
    params,
    params2,
  ] as const
}

export function getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryKey>
  >({
    queryKey: getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1NamespacesNamespaceCronjobsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}/status', 'PUT'] as const
}

export function getPutApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApisBatchV1NamespacesNamespaceCronjobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
              >['status']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}/status', 'PATCH'] as const
}

export function getPatchApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApisBatchV1NamespacesNamespaceCronjobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
              >['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApisBatchV1NamespacesNamespaceJobsQueryKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs', params, keyArgs] as const
}

export function getApisBatchV1NamespacesNamespaceJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsQueryKey>
  >({
    queryKey: getApisBatchV1NamespacesNamespaceJobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1NamespacesNamespaceJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisBatchV1NamespacesNamespaceJobsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApisBatchV1NamespacesNamespaceJobsMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs', 'POST'] as const
}

export function getPostApisBatchV1NamespacesNamespaceJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.batch.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisBatchV1NamespacesNamespaceJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1.namespaces(params).jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApisBatchV1NamespacesNamespaceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApisBatchV1NamespacesNamespaceJobsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApisBatchV1NamespacesNamespaceJobsMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs', 'DELETE'] as const
}

export function getDeleteApisBatchV1NamespacesNamespaceJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.batch.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisBatchV1NamespacesNamespaceJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApisBatchV1NamespacesNamespaceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApisBatchV1NamespacesNamespaceJobsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApisBatchV1NamespacesNamespaceJobsNameQueryKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}', params, params2] as const
}

export function getApisBatchV1NamespacesNamespaceJobsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsNameQueryKey>
  >({
    queryKey: getApisBatchV1NamespacesNamespaceJobsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1NamespacesNamespaceJobsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisBatchV1NamespacesNamespaceJobsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutApisBatchV1NamespacesNamespaceJobsNameMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}', 'PUT'] as const
}

export function getPutApisBatchV1NamespacesNamespaceJobsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisBatchV1NamespacesNamespaceJobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApisBatchV1NamespacesNamespaceJobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApisBatchV1NamespacesNamespaceJobsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApisBatchV1NamespacesNamespaceJobsNameMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}', 'DELETE'] as const
}

export function getDeleteApisBatchV1NamespacesNamespaceJobsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisBatchV1NamespacesNamespaceJobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApisBatchV1NamespacesNamespaceJobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApisBatchV1NamespacesNamespaceJobsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchApisBatchV1NamespacesNamespaceJobsNameMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}', 'PATCH'] as const
}

export function getPatchApisBatchV1NamespacesNamespaceJobsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisBatchV1NamespacesNamespaceJobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApisBatchV1NamespacesNamespaceJobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApisBatchV1NamespacesNamespaceJobsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApisBatchV1NamespacesNamespaceJobsNameStatusQueryKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return [
    'apis',
    '/apis/batch/v1/namespaces/{namespace}/jobs/{name}/status',
    params,
    params2,
  ] as const
}

export function getApisBatchV1NamespacesNamespaceJobsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsNameStatusQueryKey>
  >({
    queryKey: getApisBatchV1NamespacesNamespaceJobsNameStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1NamespacesNamespaceJobsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisBatchV1NamespacesNamespaceJobsNameStatusQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutApisBatchV1NamespacesNamespaceJobsNameStatusMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}/status', 'PUT'] as const
}

export function getPutApisBatchV1NamespacesNamespaceJobsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisBatchV1NamespacesNamespaceJobsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApisBatchV1NamespacesNamespaceJobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
              >['status']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApisBatchV1NamespacesNamespaceJobsNameStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchApisBatchV1NamespacesNamespaceJobsNameStatusMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}/status', 'PATCH'] as const
}

export function getPatchApisBatchV1NamespacesNamespaceJobsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisBatchV1NamespacesNamespaceJobsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApisBatchV1NamespacesNamespaceJobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
              >['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
            >['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
            >['status']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApisBatchV1NamespacesNamespaceJobsNameStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApisBatchV1WatchCronjobsQueryKey() {
  return ['apis', '/apis/batch/v1/watch/cronjobs'] as const
}

export function getApisBatchV1WatchCronjobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.apis.batch.v1.watch.cronjobs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1WatchCronjobsQueryKey>
  >({
    queryKey: getApisBatchV1WatchCronjobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.watch.cronjobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1WatchCronjobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchCronjobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.watch.cronjobs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisBatchV1WatchCronjobsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApisBatchV1WatchJobsQueryKey() {
  return ['apis', '/apis/batch/v1/watch/jobs'] as const
}

export function getApisBatchV1WatchJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.batch.v1.watch.jobs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1WatchJobsQueryKey>
  >({
    queryKey: getApisBatchV1WatchJobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.watch.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1WatchJobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.watch.jobs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisBatchV1WatchJobsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApisBatchV1WatchNamespacesNamespaceCronjobsQueryKey(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/batch/v1/watch/namespaces/{namespace}/cronjobs', params] as const
}

export function getApisBatchV1WatchNamespacesNamespaceCronjobsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceCronjobsQueryKey>
  >({
    queryKey: getApisBatchV1WatchNamespacesNamespaceCronjobsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.watch
        .namespaces(params)
        .cronjobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1WatchNamespacesNamespaceCronjobs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceCronjobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisBatchV1WatchNamespacesNamespaceCronjobsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryKey(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>[0],
) {
  return [
    'apis',
    '/apis/batch/v1/watch/namespaces/{namespace}/cronjobs/{name}',
    params,
    params2,
  ] as const
}

export function getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryKey>
  >({
    queryKey: getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.watch
        .namespaces(params)
        .cronjobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1WatchNamespacesNamespaceCronjobsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApisBatchV1WatchNamespacesNamespaceJobsQueryKey(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/batch/v1/watch/namespaces/{namespace}/jobs', params] as const
}

export function getApisBatchV1WatchNamespacesNamespaceJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceJobsQueryKey>
  >({
    queryKey: getApisBatchV1WatchNamespacesNamespaceJobsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.watch
        .namespaces(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1WatchNamespacesNamespaceJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisBatchV1WatchNamespacesNamespaceJobsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApisBatchV1WatchNamespacesNamespaceJobsNameQueryKey(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>[0],
) {
  return [
    'apis',
    '/apis/batch/v1/watch/namespaces/{namespace}/jobs/{name}',
    params,
    params2,
  ] as const
}

export function getApisBatchV1WatchNamespacesNamespaceJobsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceJobsNameQueryKey>
  >({
    queryKey: getApisBatchV1WatchNamespacesNamespaceJobsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.watch
        .namespaces(params)
        .jobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApisBatchV1WatchNamespacesNamespaceJobsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceJobsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisBatchV1WatchNamespacesNamespaceJobsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}
