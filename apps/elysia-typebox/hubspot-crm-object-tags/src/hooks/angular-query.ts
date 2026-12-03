import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmObjectTags202609ObjectTypeIdQueryKey(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
) {
  return ['crm', '/crm/object-tags/2026-09/{objectTypeId}', params] as const
}

export function getCrmObjectTags202609ObjectTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjectTags202609ObjectTypeIdQueryKey>
  >({
    queryKey: getCrmObjectTags202609ObjectTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm['object-tags']
        ['2026-09'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCrmObjectTags202609ObjectTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjectTags202609ObjectTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmObjectTags202609ObjectTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCrmObjectTags202609ObjectTypeIdMutationKey() {
  return ['crm', '/crm/object-tags/2026-09/{objectTypeId}', 'POST'] as const
}

export function getPostCrmObjectTags202609ObjectTypeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjectTags202609ObjectTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['object-tags']['2026-09'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCrmObjectTags202609ObjectTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmObjectTags202609ObjectTypeIdMutationOptions<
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

export function getCrmObjectTags202609ObjectTypeIdTagIdQueryKey(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
) {
  return ['crm', '/crm/object-tags/2026-09/{objectTypeId}/{tagId}', params, params2] as const
}

export function getCrmObjectTags202609ObjectTypeIdTagIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjectTags202609ObjectTypeIdTagIdQueryKey>
  >({
    queryKey: getCrmObjectTags202609ObjectTypeIdTagIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm['object-tags']
        ['2026-09'](params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCrmObjectTags202609ObjectTypeIdTagId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjectTags202609ObjectTypeIdTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmObjectTags202609ObjectTypeIdTagIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutCrmObjectTags202609ObjectTypeIdTagIdMutationKey() {
  return ['crm', '/crm/object-tags/2026-09/{objectTypeId}/{tagId}', 'PUT'] as const
}

export function getPutCrmObjectTags202609ObjectTypeIdTagIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmObjectTags202609ObjectTypeIdTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['object-tags']
        ['2026-09'](params)(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCrmObjectTags202609ObjectTypeIdTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']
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
    const mutationDefaults = getPutCrmObjectTags202609ObjectTypeIdTagIdMutationOptions<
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

export function getDeleteCrmObjectTags202609ObjectTypeIdTagIdMutationKey() {
  return ['crm', '/crm/object-tags/2026-09/{objectTypeId}/{tagId}', 'DELETE'] as const
}

export function getDeleteCrmObjectTags202609ObjectTypeIdTagIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmObjectTags202609ObjectTypeIdTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['object-tags']
        ['2026-09'](params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCrmObjectTags202609ObjectTypeIdTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']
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
    const mutationDefaults = getDeleteCrmObjectTags202609ObjectTypeIdTagIdMutationOptions<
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

export function getPatchCrmObjectTags202609ObjectTypeIdTagIdMutationKey() {
  return ['crm', '/crm/object-tags/2026-09/{objectTypeId}/{tagId}', 'PATCH'] as const
}

export function getPatchCrmObjectTags202609ObjectTypeIdTagIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmObjectTags202609ObjectTypeIdTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['object-tags']
        ['2026-09'](params)(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchCrmObjectTags202609ObjectTypeIdTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']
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
    const mutationDefaults = getPatchCrmObjectTags202609ObjectTypeIdTagIdMutationOptions<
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
