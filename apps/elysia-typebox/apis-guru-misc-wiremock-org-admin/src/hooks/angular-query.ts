import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAdminKey() {
  return ['__admin'] as const
}

export function getAdminMappingsQueryKey(
  options?: Parameters<typeof client.__admin.mappings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['__admin', '/__admin/mappings', keyArgs] as const
}

export function getAdminMappingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.__admin.mappings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.get>>['error'], null>,
>(options?: Parameters<typeof client.__admin.mappings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.mappings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminMappingsQueryKey>
  >({
    queryKey: getAdminMappingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.__admin.mappings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminMappings<
  TData = Extract<Awaited<ReturnType<typeof client.__admin.mappings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.__admin.mappings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__admin.mappings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminMappingsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminMappingsMutationKey() {
  return ['__admin', '/__admin/mappings', 'POST'] as const
}

export function getPostAdminMappingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.mappings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.mappings.post>[0]
      options?: Parameters<typeof client.__admin.mappings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.__admin.mappings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.__admin.mappings.post>[0]
          options?: Parameters<typeof client.__admin.mappings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminMappingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminMappingsMutationKey() {
  return ['__admin', '/__admin/mappings', 'DELETE'] as const
}

export function getDeleteAdminMappingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.mappings.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.mappings.delete>[0]
      options?: Parameters<typeof client.__admin.mappings.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.mappings.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.__admin.mappings.delete>[0]
          options?: Parameters<typeof client.__admin.mappings.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminMappingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminMappingsFindByMetadataMutationKey() {
  return ['__admin', '/__admin/mappings/find-by-metadata', 'POST'] as const
}

export function getPostAdminMappingsFindByMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.mappings)['find-by-metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.__admin.mappings)['find-by-metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[0]
      options?: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMappingsFindByMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings['find-by-metadata'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminMappingsFindByMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.mappings)['find-by-metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.__admin.mappings)['find-by-metadata']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[0]
          options?: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminMappingsFindByMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminMappingsImportMutationKey() {
  return ['__admin', '/__admin/mappings/import', 'POST'] as const
}

export function getPostAdminMappingsImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.mappings.import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.mappings.import.post>[0]
      options?: Parameters<typeof client.__admin.mappings.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMappingsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminMappingsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.mappings.import.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.__admin.mappings.import.post>[0]
          options?: Parameters<typeof client.__admin.mappings.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminMappingsImportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminMappingsRemoveByMetadataMutationKey() {
  return ['__admin', '/__admin/mappings/remove-by-metadata', 'POST'] as const
}

export function getPostAdminMappingsRemoveByMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.mappings)['remove-by-metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.__admin.mappings)['remove-by-metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[0]
      options?: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMappingsRemoveByMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings['remove-by-metadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminMappingsRemoveByMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.mappings)['remove-by-metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.__admin.mappings)['remove-by-metadata']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[0]
          options?: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminMappingsRemoveByMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminMappingsResetMutationKey() {
  return ['__admin', '/__admin/mappings/reset', 'POST'] as const
}

export function getPostAdminMappingsResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.mappings.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.mappings.reset.post>[0]
      options?: Parameters<typeof client.__admin.mappings.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMappingsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminMappingsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.mappings.reset.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.__admin.mappings.reset.post>[0]
          options?: Parameters<typeof client.__admin.mappings.reset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminMappingsResetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminMappingsSaveMutationKey() {
  return ['__admin', '/__admin/mappings/save', 'POST'] as const
}

export function getPostAdminMappingsSaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.save.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.mappings.save.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.mappings.save.post>[0]
      options?: Parameters<typeof client.__admin.mappings.save.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMappingsSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings.save.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminMappingsSave<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.save.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.mappings.save.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.__admin.mappings.save.post>[0]
          options?: Parameters<typeof client.__admin.mappings.save.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminMappingsSaveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminMappingsStubMappingIdQueryKey(
  params: Parameters<typeof client.__admin.mappings>[0],
) {
  return ['__admin', '/__admin/mappings/{stubMappingId}', params] as const
}

export function getAdminMappingsStubMappingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.__admin.mappings>[0],
  options?: Parameters<ReturnType<typeof client.__admin.mappings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminMappingsStubMappingIdQueryKey>
  >({
    queryKey: getAdminMappingsStubMappingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.__admin
        .mappings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminMappingsStubMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.__admin.mappings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminMappingsStubMappingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.__admin.mappings>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminMappingsStubMappingIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutAdminMappingsStubMappingIdMutationKey() {
  return ['__admin', '/__admin/mappings/{stubMappingId}', 'PUT'] as const
}

export function getPutAdminMappingsStubMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.__admin.mappings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminMappingsStubMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutAdminMappingsStubMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.__admin.mappings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[0]
          options?: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminMappingsStubMappingIdMutationOptions<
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

export function getDeleteAdminMappingsStubMappingIdMutationKey() {
  return ['__admin', '/__admin/mappings/{stubMappingId}', 'DELETE'] as const
}

export function getDeleteAdminMappingsStubMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.__admin.mappings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminMappingsStubMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminMappingsStubMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.__admin.mappings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminMappingsStubMappingIdMutationOptions<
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

export function getPostAdminNearMissesRequestMutationKey() {
  return ['__admin', '/__admin/near-misses/request', 'POST'] as const
}

export function getPostAdminNearMissesRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin)['near-misses']['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.__admin)['near-misses']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[0]
      options?: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminNearMissesRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin['near-misses'].request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminNearMissesRequest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin)['near-misses']['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.__admin)['near-misses']['request']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[0]
          options?: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminNearMissesRequestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminNearMissesRequestPatternMutationKey() {
  return ['__admin', '/__admin/near-misses/request-pattern', 'POST'] as const
}

export function getPostAdminNearMissesRequestPatternMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin)['near-misses']['request-pattern']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.__admin)['near-misses']['request-pattern']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.__admin)['near-misses']['request-pattern']['post']>[0]
      options?: Parameters<(typeof client.__admin)['near-misses']['request-pattern']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminNearMissesRequestPatternMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin['near-misses']['request-pattern'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminNearMissesRequestPattern<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin)['near-misses']['request-pattern']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.__admin)['near-misses']['request-pattern']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.__admin)['near-misses']['request-pattern']['post']>[0]
          options?: Parameters<(typeof client.__admin)['near-misses']['request-pattern']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminNearMissesRequestPatternMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminRecordingsSnapshotMutationKey() {
  return ['__admin', '/__admin/recordings/snapshot', 'POST'] as const
}

export function getPostAdminRecordingsSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.__admin.recordings.snapshot.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.recordings.snapshot.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.recordings.snapshot.post>[0]
      options?: Parameters<typeof client.__admin.recordings.snapshot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRecordingsSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.recordings.snapshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminRecordingsSnapshot<
  TError = Exclude<
    Awaited<ReturnType<typeof client.__admin.recordings.snapshot.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.recordings.snapshot.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.__admin.recordings.snapshot.post>[0]
          options?: Parameters<typeof client.__admin.recordings.snapshot.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRecordingsSnapshotMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminRecordingsStartMutationKey() {
  return ['__admin', '/__admin/recordings/start', 'POST'] as const
}

export function getPostAdminRecordingsStartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.recordings.start.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.recordings.start.post>[0]
      options?: Parameters<typeof client.__admin.recordings.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRecordingsStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.recordings.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminRecordingsStart<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.recordings.start.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.__admin.recordings.start.post>[0]
          options?: Parameters<typeof client.__admin.recordings.start.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRecordingsStartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminRecordingsStatusQueryKey() {
  return ['__admin', '/__admin/recordings/status'] as const
}

export function getAdminRecordingsStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.__admin.recordings.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.status.get>>['error'], null>,
>(options?: Parameters<typeof client.__admin.recordings.status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.recordings.status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRecordingsStatusQueryKey>
  >({
    queryKey: getAdminRecordingsStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.__admin.recordings.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminRecordingsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.__admin.recordings.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.recordings.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRecordingsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__admin.recordings.status.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminRecordingsStatusQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminRecordingsStopMutationKey() {
  return ['__admin', '/__admin/recordings/stop', 'POST'] as const
}

export function getPostAdminRecordingsStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.recordings.stop.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.recordings.stop.post>[0]
      options?: Parameters<typeof client.__admin.recordings.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRecordingsStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.recordings.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminRecordingsStop<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.recordings.stop.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.__admin.recordings.stop.post>[0]
          options?: Parameters<typeof client.__admin.recordings.stop.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRecordingsStopMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminRequestsQueryKey(
  options?: Parameters<typeof client.__admin.requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['__admin', '/__admin/requests', keyArgs] as const
}

export function getAdminRequestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.__admin.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.get>>['error'], null>,
>(options?: Parameters<typeof client.__admin.requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRequestsQueryKey>
  >({
    queryKey: getAdminRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.__admin.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminRequests<
  TData = Extract<Awaited<ReturnType<typeof client.__admin.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.__admin.requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__admin.requests.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminRequestsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getDeleteAdminRequestsMutationKey() {
  return ['__admin', '/__admin/requests', 'DELETE'] as const
}

export function getDeleteAdminRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.requests.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.requests.delete>[0]
      options?: Parameters<typeof client.__admin.requests.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.requests.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.__admin.requests.delete>[0]
          options?: Parameters<typeof client.__admin.requests.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminRequestsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminRequestsCountMutationKey() {
  return ['__admin', '/__admin/requests/count', 'POST'] as const
}

export function getPostAdminRequestsCountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.count.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.requests.count.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.requests.count.post>[0]
      options?: Parameters<typeof client.__admin.requests.count.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRequestsCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests.count.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminRequestsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.count.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.requests.count.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.__admin.requests.count.post>[0]
          options?: Parameters<typeof client.__admin.requests.count.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRequestsCountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminRequestsFindMutationKey() {
  return ['__admin', '/__admin/requests/find', 'POST'] as const
}

export function getPostAdminRequestsFindMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.find.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.requests.find.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.requests.find.post>[0]
      options?: Parameters<typeof client.__admin.requests.find.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRequestsFindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests.find.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminRequestsFind<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.find.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.requests.find.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.__admin.requests.find.post>[0]
          options?: Parameters<typeof client.__admin.requests.find.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRequestsFindMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminRequestsRemoveMutationKey() {
  return ['__admin', '/__admin/requests/remove', 'POST'] as const
}

export function getPostAdminRequestsRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.requests.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.requests.remove.post>[0]
      options?: Parameters<typeof client.__admin.requests.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRequestsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminRequestsRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.requests.remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.__admin.requests.remove.post>[0]
          options?: Parameters<typeof client.__admin.requests.remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRequestsRemoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminRequestsRemoveByMetadataMutationKey() {
  return ['__admin', '/__admin/requests/remove-by-metadata', 'POST'] as const
}

export function getPostAdminRequestsRemoveByMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.requests)['remove-by-metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.__admin.requests)['remove-by-metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[0]
      options?: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRequestsRemoveByMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests['remove-by-metadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminRequestsRemoveByMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.requests)['remove-by-metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.__admin.requests)['remove-by-metadata']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[0]
          options?: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRequestsRemoveByMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminRequestsResetMutationKey() {
  return ['__admin', '/__admin/requests/reset', 'POST'] as const
}

export function getPostAdminRequestsResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.requests.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.requests.reset.post>[0]
      options?: Parameters<typeof client.__admin.requests.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRequestsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminRequestsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.requests.reset.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.__admin.requests.reset.post>[0]
          options?: Parameters<typeof client.__admin.requests.reset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRequestsResetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminRequestsUnmatchedQueryKey() {
  return ['__admin', '/__admin/requests/unmatched'] as const
}

export function getAdminRequestsUnmatchedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.__admin.requests.unmatched.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRequestsUnmatchedQueryKey>
  >({
    queryKey: getAdminRequestsUnmatchedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.__admin.requests.unmatched.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminRequestsUnmatched<
  TData = Extract<
    Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRequestsUnmatchedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__admin.requests.unmatched.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminRequestsUnmatchedQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminRequestsUnmatchedNearMissesQueryKey() {
  return ['__admin', '/__admin/requests/unmatched/near-misses'] as const
}

export function getAdminRequestsUnmatchedNearMissesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.__admin.requests.unmatched)['near-misses']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRequestsUnmatchedNearMissesQueryKey>
  >({
    queryKey: getAdminRequestsUnmatchedNearMissesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.__admin.requests.unmatched['near-misses'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminRequestsUnmatchedNearMisses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRequestsUnmatchedNearMissesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.__admin.requests.unmatched)['near-misses']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminRequestsUnmatchedNearMissesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getAdminRequestsRequestIdQueryKey(
  params: Parameters<typeof client.__admin.requests>[0],
) {
  return ['__admin', '/__admin/requests/{requestId}', params] as const
}

export function getAdminRequestsRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.__admin.requests>[0],
  options?: Parameters<ReturnType<typeof client.__admin.requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRequestsRequestIdQueryKey>
  >({
    queryKey: getAdminRequestsRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.__admin
        .requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminRequestsRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.__admin.requests>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRequestsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.__admin.requests>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminRequestsRequestIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteAdminRequestsRequestIdMutationKey() {
  return ['__admin', '/__admin/requests/{requestId}', 'DELETE'] as const
}

export function getDeleteAdminRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.__admin.requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminRequestsRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.__admin.requests>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminRequestsRequestIdMutationOptions<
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

export function getPostAdminResetMutationKey() {
  return ['__admin', '/__admin/reset', 'POST'] as const
}

export function getPostAdminResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.reset.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.reset.post>[0]
      options?: Parameters<typeof client.__admin.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReset<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.__admin.reset.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.__admin.reset.post>[0]
          options?: Parameters<typeof client.__admin.reset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminResetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminScenariosQueryKey() {
  return ['__admin', '/__admin/scenarios'] as const
}

export function getAdminScenariosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.__admin.scenarios.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.scenarios.get>>['error'], null>,
>(options?: Parameters<typeof client.__admin.scenarios.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.scenarios.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminScenariosQueryKey>
  >({
    queryKey: getAdminScenariosQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.__admin.scenarios.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminScenarios<
  TData = Extract<
    Awaited<ReturnType<typeof client.__admin.scenarios.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.scenarios.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.__admin.scenarios.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminScenariosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__admin.scenarios.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminScenariosQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminScenariosResetMutationKey() {
  return ['__admin', '/__admin/scenarios/reset', 'POST'] as const
}

export function getPostAdminScenariosResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.scenarios.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.scenarios.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.scenarios.reset.post>[0]
      options?: Parameters<typeof client.__admin.scenarios.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminScenariosResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.scenarios.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminScenariosReset<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.scenarios.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.__admin.scenarios.reset.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.__admin.scenarios.reset.post>[0]
          options?: Parameters<typeof client.__admin.scenarios.reset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminScenariosResetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminSettingsMutationKey() {
  return ['__admin', '/__admin/settings', 'POST'] as const
}

export function getPostAdminSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.settings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.settings.post>[0]
      options?: Parameters<typeof client.__admin.settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.__admin.settings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.__admin.settings.post>[0]
          options?: Parameters<typeof client.__admin.settings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminShutdownMutationKey() {
  return ['__admin', '/__admin/shutdown', 'POST'] as const
}

export function getPostAdminShutdownMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.shutdown.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.shutdown.post>[0]
      options?: Parameters<typeof client.__admin.shutdown.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminShutdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.shutdown.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminShutdown<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.__admin.shutdown.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.__admin.shutdown.post>[0]
          options?: Parameters<typeof client.__admin.shutdown.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminShutdownMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
