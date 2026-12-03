import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmImports202609QueryKey(
  options?: Parameters<(typeof client.crm.imports)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/imports/2026-09', keyArgs] as const
}

export function getCrmImports202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.imports)['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmImports202609QueryKey>
  >({
    queryKey: getCrmImports202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.imports['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCrmImports202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmImports202609QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.imports)['2026-09']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCrmImports202609QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCrmImports202609MutationKey() {
  return ['crm', '/crm/imports/2026-09', 'POST'] as const
}

export function getPostCrmImports202609MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.imports)['2026-09']['post']>[0]
      options?: Parameters<(typeof client.crm.imports)['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmImports202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.imports['2026-09'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmImports202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.crm.imports)['2026-09']['post']>[0]
            options?: Parameters<(typeof client.crm.imports)['2026-09']['post']>[1]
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
    const mutationDefaults = getPostCrmImports202609MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCrmImports202609ImportIdQueryKey(
  params: Parameters<(typeof client.crm.imports)['2026-09']>[0],
) {
  return ['crm', '/crm/imports/2026-09/{importId}', params] as const
}

export function getCrmImports202609ImportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmImports202609ImportIdQueryKey>
  >({
    queryKey: getCrmImports202609ImportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.imports['2026-09'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCrmImports202609ImportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmImports202609ImportIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmImports202609ImportIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostCrmImports202609ImportIdCancelMutationKey() {
  return ['crm', '/crm/imports/2026-09/{importId}/cancel', 'POST'] as const
}

export function getPostCrmImports202609ImportIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.imports)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmImports202609ImportIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.imports['2026-09'](params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmImports202609ImportIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']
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
    const mutationDefaults = getPostCrmImports202609ImportIdCancelMutationOptions<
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

export function getCrmImports202609ImportIdErrorsQueryKey(
  params: Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/imports/2026-09/{importId}/errors', params, keyArgs] as const
}

export function getCrmImports202609ImportIdErrorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmImports202609ImportIdErrorsQueryKey>
  >({
    queryKey: getCrmImports202609ImportIdErrorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.imports['2026-09'](params).errors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCrmImports202609ImportIdErrors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmImports202609ImportIdErrorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmImports202609ImportIdErrorsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
