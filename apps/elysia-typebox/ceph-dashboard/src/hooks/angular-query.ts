import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiAuthMutationKey() {
  return ['api', '/api/auth', 'POST'] as const
}

export function getPostApiAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.post>[0]
      options?: Parameters<typeof client.api.auth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.auth.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.auth.post>[0]
          options?: Parameters<typeof client.api.auth.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiAuthMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiAuthCheckMutationKey() {
  return ['api', '/api/auth/check', 'POST'] as const
}

export function getPostApiAuthCheckMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.check.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.check.post>[0]
      options: Parameters<typeof client.api.auth.check.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiAuthCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.auth.check.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.auth.check.post>[0]
          options: Parameters<typeof client.api.auth.check.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiAuthCheckMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiAuthLogoutMutationKey() {
  return ['api', '/api/auth/logout', 'POST'] as const
}

export function getPostApiAuthLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.auth.logout.post>[0]
      options?: Parameters<typeof client.api.auth.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiAuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.auth.logout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.auth.logout.post>[0]
          options?: Parameters<typeof client.api.auth.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiAuthLogoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiBlockImageQueryKey(
  options?: Parameters<typeof client.api.block.image.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/block/image', keyArgs] as const
}

export function getApiBlockImageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.block.image.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.block.image.get>>['error'], null>,
>(options?: Parameters<typeof client.api.block.image.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.block.image.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockImageQueryKey>
  >({
    queryKey: getApiBlockImageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block.image.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockImage<
  TData = Extract<Awaited<ReturnType<typeof client.api.block.image.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.block.image.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.block.image.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockImageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.block.image.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBlockImageQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiBlockImageMutationKey() {
  return ['api', '/api/block/image', 'POST'] as const
}

export function getPostApiBlockImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.block.image.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.block.image.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.block.image.post>[0]
      options?: Parameters<typeof client.api.block.image.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockImage<
  TError = Exclude<Awaited<ReturnType<typeof client.api.block.image.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.block.image.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.block.image.post>[0]
          options?: Parameters<typeof client.api.block.image.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBlockImageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiBlockImageCloneFormatVersionQueryKey() {
  return ['api', '/api/block/image/clone_format_version'] as const
}

export function getApiBlockImageCloneFormatVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.block.image.clone_format_version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.block.image.clone_format_version.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.block.image.clone_format_version.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.block.image.clone_format_version.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockImageCloneFormatVersionQueryKey>
  >({
    queryKey: getApiBlockImageCloneFormatVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block.image.clone_format_version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockImageCloneFormatVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.block.image.clone_format_version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.block.image.clone_format_version.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.block.image.clone_format_version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockImageCloneFormatVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.block.image.clone_format_version.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBlockImageCloneFormatVersionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getApiBlockImageDefaultFeaturesQueryKey() {
  return ['api', '/api/block/image/default_features'] as const
}

export function getApiBlockImageDefaultFeaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.block.image.default_features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.block.image.default_features.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.block.image.default_features.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.block.image.default_features.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockImageDefaultFeaturesQueryKey>
  >({
    queryKey: getApiBlockImageDefaultFeaturesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block.image.default_features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockImageDefaultFeatures<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.block.image.default_features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.block.image.default_features.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.block.image.default_features.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockImageDefaultFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.block.image.default_features.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBlockImageDefaultFeaturesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getApiBlockImageTrashQueryKey(
  options?: Parameters<typeof client.api.block.image.trash.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/block/image/trash', keyArgs] as const
}

export function getApiBlockImageTrashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.block.image.trash.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.block.image.trash.get>>['error'], null>,
>(options?: Parameters<typeof client.api.block.image.trash.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.block.image.trash.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockImageTrashQueryKey>
  >({
    queryKey: getApiBlockImageTrashQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block.image.trash.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockImageTrash<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.block.image.trash.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.block.image.trash.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.block.image.trash.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockImageTrashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.block.image.trash.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBlockImageTrashQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiBlockImageTrashPurgeMutationKey() {
  return ['api', '/api/block/image/trash/purge', 'POST'] as const
}

export function getPostApiBlockImageTrashPurgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.block.image.trash.purge.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.block.image.trash.purge.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.block.image.trash.purge.post>[0]
      options?: Parameters<typeof client.api.block.image.trash.purge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageTrashPurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.image.trash.purge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockImageTrashPurge<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.block.image.trash.purge.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.block.image.trash.purge.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.block.image.trash.purge.post>[0]
          options?: Parameters<typeof client.api.block.image.trash.purge.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBlockImageTrashPurgeMutationOptions<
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

export function getDeleteApiBlockImageTrashImageIdSpecMutationKey() {
  return ['api', '/api/block/image/trash/{image_id_spec}', 'DELETE'] as const
}

export function getDeleteApiBlockImageTrashImageIdSpecMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image.trash>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.image.trash>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.image.trash>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.block.image.trash>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.block.image.trash>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockImageTrashImageIdSpecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.image.trash(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiBlockImageTrashImageIdSpec<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image.trash>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.image.trash>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.image.trash>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.block.image.trash>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.block.image.trash>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiBlockImageTrashImageIdSpecMutationOptions<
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

export function getPostApiBlockImageTrashImageIdSpecRestoreMutationKey() {
  return ['api', '/api/block/image/trash/{image_id_spec}/restore', 'POST'] as const
}

export function getPostApiBlockImageTrashImageIdSpecRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.block.image.trash>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.image.trash>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.image.trash>['restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.block.image.trash>['restore']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.block.image.trash>['restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageTrashImageIdSpecRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.image.trash(params).restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockImageTrashImageIdSpecRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.block.image.trash>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.image.trash>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.image.trash>['restore']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.block.image.trash>['restore']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.block.image.trash>['restore']['post']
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
    const mutationDefaults = getPostApiBlockImageTrashImageIdSpecRestoreMutationOptions<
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

export function getApiBlockImageImageSpecQueryKey(
  params: Parameters<typeof client.api.block.image>[0],
  options?: Parameters<ReturnType<typeof client.api.block.image>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/block/image/{image_spec}', params, keyArgs] as const
}

export function getApiBlockImageImageSpecQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.block.image>[0],
  options?: Parameters<ReturnType<typeof client.api.block.image>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.image>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockImageImageSpecQueryKey>
  >({
    queryKey: getApiBlockImageImageSpecQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block
        .image(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockImageImageSpec<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.block.image>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.image>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockImageImageSpecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.block.image>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBlockImageImageSpecQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiBlockImageImageSpecMutationKey() {
  return ['api', '/api/block/image/{image_spec}', 'PUT'] as const
}

export function getPutApiBlockImageImageSpecMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.image>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.image>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.block.image>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.block.image>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockImageImageSpecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.image(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiBlockImageImageSpec<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.image>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.image>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.block.image>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.block.image>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiBlockImageImageSpecMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiBlockImageImageSpecMutationKey() {
  return ['api', '/api/block/image/{image_spec}', 'DELETE'] as const
}

export function getDeleteApiBlockImageImageSpecMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.image>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.image>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.block.image>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.block.image>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockImageImageSpecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.image(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiBlockImageImageSpec<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.image>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.image>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.block.image>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.block.image>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiBlockImageImageSpecMutationOptions<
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

export function getPostApiBlockImageImageSpecCopyMutationKey() {
  return ['api', '/api/block/image/{image_spec}/copy', 'POST'] as const
}

export function getPostApiBlockImageImageSpecCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.image>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.image>['copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.block.image>['copy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.block.image>['copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageImageSpecCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.image(params).copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockImageImageSpecCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.image>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.image>['copy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.block.image>['copy']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.block.image>['copy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBlockImageImageSpecCopyMutationOptions<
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

export function getPostApiBlockImageImageSpecFlattenMutationKey() {
  return ['api', '/api/block/image/{image_spec}/flatten', 'POST'] as const
}

export function getPostApiBlockImageImageSpecFlattenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['flatten']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.image>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.image>['flatten']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.block.image>['flatten']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.block.image>['flatten']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageImageSpecFlattenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.image(params).flatten.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockImageImageSpecFlatten<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['flatten']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.image>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.image>['flatten']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.block.image>['flatten']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.block.image>['flatten']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBlockImageImageSpecFlattenMutationOptions<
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

export function getPostApiBlockImageImageSpecMoveTrashMutationKey() {
  return ['api', '/api/block/image/{image_spec}/move_trash', 'POST'] as const
}

export function getPostApiBlockImageImageSpecMoveTrashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['move_trash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.image>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.image>['move_trash']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.block.image>['move_trash']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.block.image>['move_trash']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageImageSpecMoveTrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.image(params).move_trash.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockImageImageSpecMoveTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['move_trash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.image>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.image>['move_trash']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.block.image>['move_trash']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.block.image>['move_trash']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBlockImageImageSpecMoveTrashMutationOptions<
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

export function getPostApiBlockImageImageSpecSnapMutationKey() {
  return ['api', '/api/block/image/{image_spec}/snap', 'POST'] as const
}

export function getPostApiBlockImageImageSpecSnapMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['snap']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.image>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.image>['snap']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.block.image>['snap']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.block.image>['snap']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageImageSpecSnapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.image(params).snap.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockImageImageSpecSnap<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.image>['snap']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.image>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.image>['snap']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.block.image>['snap']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.block.image>['snap']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBlockImageImageSpecSnapMutationOptions<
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

export function getPutApiBlockImageImageSpecSnapSnapshotNameMutationKey() {
  return ['api', '/api/block/image/{image_spec}/snap/{snapshot_name}', 'PUT'] as const
}

export function getPutApiBlockImageImageSpecSnapSnapshotNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.image>[0],
  params2: Parameters<ReturnType<typeof client.api.block.image>['snap']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockImageImageSpecSnapSnapshotNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.image(params).snap(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiBlockImageImageSpecSnapSnapshotName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.image>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.image>['snap']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.image>['snap']>['put']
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
    const mutationDefaults = getPutApiBlockImageImageSpecSnapSnapshotNameMutationOptions<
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

export function getDeleteApiBlockImageImageSpecSnapSnapshotNameMutationKey() {
  return ['api', '/api/block/image/{image_spec}/snap/{snapshot_name}', 'DELETE'] as const
}

export function getDeleteApiBlockImageImageSpecSnapSnapshotNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.image>[0],
  params2: Parameters<ReturnType<typeof client.api.block.image>['snap']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.block.image>['snap']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockImageImageSpecSnapSnapshotNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block
        .image(params)
        .snap(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiBlockImageImageSpecSnapSnapshotName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.image>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.image>['snap']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.image>['snap']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.image>['snap']>['delete']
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
    const mutationDefaults = getDeleteApiBlockImageImageSpecSnapSnapshotNameMutationOptions<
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

export function getPostApiBlockImageImageSpecSnapSnapshotNameCloneMutationKey() {
  return ['api', '/api/block/image/{image_spec}/snap/{snapshot_name}/clone', 'POST'] as const
}

export function getPostApiBlockImageImageSpecSnapSnapshotNameCloneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.image>[0],
  params2: Parameters<ReturnType<typeof client.api.block.image>['snap']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['clone']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.block.image>['snap']>['clone']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.block.image>['snap']>['clone']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageImageSpecSnapSnapshotNameCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block
        .image(params)
        .snap(params2)
        .clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockImageImageSpecSnapSnapshotNameClone<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.image>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.image>['snap']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.block.image>['snap']>['clone']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.block.image>['snap']>['clone']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.image>['snap']>['clone']['post']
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
    const mutationDefaults = getPostApiBlockImageImageSpecSnapSnapshotNameCloneMutationOptions<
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

export function getPostApiBlockImageImageSpecSnapSnapshotNameRollbackMutationKey() {
  return ['api', '/api/block/image/{image_spec}/snap/{snapshot_name}/rollback', 'POST'] as const
}

export function getPostApiBlockImageImageSpecSnapSnapshotNameRollbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['rollback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.image>[0],
  params2: Parameters<ReturnType<typeof client.api.block.image>['snap']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.block.image>['snap']>['rollback']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.block.image>['snap']>['rollback']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.block.image>['snap']>['rollback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageImageSpecSnapSnapshotNameRollbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block
        .image(params)
        .snap(params2)
        .rollback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockImageImageSpecSnapSnapshotNameRollback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.image>['snap']>['rollback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.image>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.image>['snap']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.block.image>['snap']>['rollback']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.image>['snap']>['rollback']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.image>['snap']>['rollback']['post']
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
    const mutationDefaults = getPostApiBlockImageImageSpecSnapSnapshotNameRollbackMutationOptions<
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

export function getApiBlockMirroringPoolPoolNameQueryKey(
  params: Parameters<typeof client.api.block.mirroring.pool>[0],
) {
  return ['api', '/api/block/mirroring/pool/{pool_name}', params] as const
}

export function getApiBlockMirroringPoolPoolNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.block.mirroring.pool>[0],
  options?: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringPoolPoolNameQueryKey>
  >({
    queryKey: getApiBlockMirroringPoolPoolNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block.mirroring
        .pool(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockMirroringPoolPoolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.block.mirroring.pool>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockMirroringPoolPoolNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBlockMirroringPoolPoolNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiBlockMirroringPoolPoolNameMutationKey() {
  return ['api', '/api/block/mirroring/pool/{pool_name}', 'PUT'] as const
}

export function getPutApiBlockMirroringPoolPoolNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.mirroring.pool>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockMirroringPoolPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.mirroring.pool(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiBlockMirroringPoolPoolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.mirroring.pool>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiBlockMirroringPoolPoolNameMutationOptions<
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

export function getPostApiBlockMirroringPoolPoolNameBootstrapPeerMutationKey() {
  return ['api', '/api/block/mirroring/pool/{pool_name}/bootstrap/peer', 'POST'] as const
}

export function getPostApiBlockMirroringPoolPoolNameBootstrapPeerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['peer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.mirroring.pool>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['peer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['peer']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['peer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockMirroringPoolPoolNameBootstrapPeerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.mirroring
        .pool(params)
        .bootstrap.peer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockMirroringPoolPoolNameBootstrapPeer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['peer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.mirroring.pool>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['peer']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['peer']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['peer']['post']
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
    const mutationDefaults = getPostApiBlockMirroringPoolPoolNameBootstrapPeerMutationOptions<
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

export function getPostApiBlockMirroringPoolPoolNameBootstrapTokenMutationKey() {
  return ['api', '/api/block/mirroring/pool/{pool_name}/bootstrap/token', 'POST'] as const
}

export function getPostApiBlockMirroringPoolPoolNameBootstrapTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.mirroring.pool>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['token']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['token']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockMirroringPoolPoolNameBootstrapTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.mirroring
        .pool(params)
        .bootstrap.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockMirroringPoolPoolNameBootstrapToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.mirroring.pool>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['token']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['token']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.block.mirroring.pool>['bootstrap']['token']['post']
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
    const mutationDefaults = getPostApiBlockMirroringPoolPoolNameBootstrapTokenMutationOptions<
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

export function getApiBlockMirroringPoolPoolNamePeerQueryKey(
  params: Parameters<typeof client.api.block.mirroring.pool>[0],
) {
  return ['api', '/api/block/mirroring/pool/{pool_name}/peer', params] as const
}

export function getApiBlockMirroringPoolPoolNamePeerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.block.mirroring.pool>[0],
  options?: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['peer']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringPoolPoolNamePeerQueryKey>
  >({
    queryKey: getApiBlockMirroringPoolPoolNamePeerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block.mirroring
        .pool(params)
        .peer.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockMirroringPoolPoolNamePeer<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.block.mirroring.pool>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockMirroringPoolPoolNamePeerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['peer']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBlockMirroringPoolPoolNamePeerQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiBlockMirroringPoolPoolNamePeerMutationKey() {
  return ['api', '/api/block/mirroring/pool/{pool_name}/peer', 'POST'] as const
}

export function getPostApiBlockMirroringPoolPoolNamePeerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.mirroring.pool>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['peer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['peer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockMirroringPoolPoolNamePeerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.mirroring.pool(params).peer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockMirroringPoolPoolNamePeer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.mirroring.pool>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['peer']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.block.mirroring.pool>['peer']['post']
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
    const mutationDefaults = getPostApiBlockMirroringPoolPoolNamePeerMutationOptions<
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

export function getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryKey(
  params: Parameters<typeof client.api.block.mirroring.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['peer']>[0],
) {
  return ['api', '/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}', params, params2] as const
}

export function getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.block.mirroring.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['peer']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryKey>
  >({
    queryKey: getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block.mirroring
        .pool(params)
        .peer(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockMirroringPoolPoolNamePeerPeerUuid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.block.mirroring.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.mirroring.pool>['peer']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutApiBlockMirroringPoolPoolNamePeerPeerUuidMutationKey() {
  return ['api', '/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}', 'PUT'] as const
}

export function getPutApiBlockMirroringPoolPoolNamePeerPeerUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.mirroring.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['peer']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockMirroringPoolPoolNamePeerPeerUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.mirroring
        .pool(params)
        .peer(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiBlockMirroringPoolPoolNamePeerPeerUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.mirroring.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.mirroring.pool>['peer']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['put']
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
    const mutationDefaults = getPutApiBlockMirroringPoolPoolNamePeerPeerUuidMutationOptions<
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

export function getDeleteApiBlockMirroringPoolPoolNamePeerPeerUuidMutationKey() {
  return ['api', '/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}', 'DELETE'] as const
}

export function getDeleteApiBlockMirroringPoolPoolNamePeerPeerUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.mirroring.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.mirroring.pool>['peer']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockMirroringPoolPoolNamePeerPeerUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.mirroring
        .pool(params)
        .peer(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiBlockMirroringPoolPoolNamePeerPeerUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.mirroring.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.mirroring.pool>['peer']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.mirroring.pool>['peer']>['delete']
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
    const mutationDefaults = getDeleteApiBlockMirroringPoolPoolNamePeerPeerUuidMutationOptions<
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

export function getApiBlockMirroringSiteNameQueryKey() {
  return ['api', '/api/block/mirroring/site_name'] as const
}

export function getApiBlockMirroringSiteNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.block.mirroring.site_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.block.mirroring.site_name.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.block.mirroring.site_name.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.block.mirroring.site_name.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringSiteNameQueryKey>
  >({
    queryKey: getApiBlockMirroringSiteNameQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block.mirroring.site_name.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockMirroringSiteName<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.block.mirroring.site_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.block.mirroring.site_name.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.block.mirroring.site_name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockMirroringSiteNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.block.mirroring.site_name.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBlockMirroringSiteNameQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiBlockMirroringSiteNameMutationKey() {
  return ['api', '/api/block/mirroring/site_name', 'PUT'] as const
}

export function getPutApiBlockMirroringSiteNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.block.mirroring.site_name.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.block.mirroring.site_name.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.block.mirroring.site_name.put>[0]
      options?: Parameters<typeof client.api.block.mirroring.site_name.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockMirroringSiteNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.mirroring.site_name.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiBlockMirroringSiteName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.block.mirroring.site_name.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.block.mirroring.site_name.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.block.mirroring.site_name.put>[0]
          options?: Parameters<typeof client.api.block.mirroring.site_name.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiBlockMirroringSiteNameMutationOptions<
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

export function getApiBlockMirroringSummaryQueryKey() {
  return ['api', '/api/block/mirroring/summary'] as const
}

export function getApiBlockMirroringSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.block.mirroring.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.block.mirroring.summary.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.block.mirroring.summary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.block.mirroring.summary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringSummaryQueryKey>
  >({
    queryKey: getApiBlockMirroringSummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block.mirroring.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockMirroringSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.block.mirroring.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.block.mirroring.summary.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.block.mirroring.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockMirroringSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.block.mirroring.summary.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBlockMirroringSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiBlockMirroringPoolNameImageNameSummaryQueryKey(
  params: Parameters<typeof client.api.block.mirroring>[0],
  params2: Parameters<ReturnType<typeof client.api.block.mirroring>>[0],
) {
  return ['api', '/api/block/mirroring/{pool_name}/{image_name}/summary', params, params2] as const
}

export function getApiBlockMirroringPoolNameImageNameSummaryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring>>['summary']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring>>['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.block.mirroring>[0],
  params2: Parameters<ReturnType<typeof client.api.block.mirroring>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.block.mirroring>>['summary']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring>>['summary']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringPoolNameImageNameSummaryQueryKey>
  >({
    queryKey: getApiBlockMirroringPoolNameImageNameSummaryQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block
        .mirroring(params)(params2)
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockMirroringPoolNameImageNameSummary<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring>>['summary']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring>>['summary']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.block.mirroring>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.mirroring>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.block.mirroring>>['summary']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockMirroringPoolNameImageNameSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.block.mirroring>>['summary']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBlockMirroringPoolNameImageNameSummaryQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiBlockPoolPoolNameGroupQueryKey(
  params: Parameters<typeof client.api.block.pool>[0],
  options?: Parameters<ReturnType<typeof client.api.block.pool>['group']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/block/pool/{pool_name}/group', params, keyArgs] as const
}

export function getApiBlockPoolPoolNameGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['group']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  options?: Parameters<ReturnType<typeof client.api.block.pool>['group']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['group']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockPoolPoolNameGroupQueryKey>
  >({
    queryKey: getApiBlockPoolPoolNameGroupQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block
        .pool(params)
        .group.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockPoolPoolNameGroup<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['group']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['group']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockPoolPoolNameGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.block.pool>['group']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBlockPoolPoolNameGroupQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiBlockPoolPoolNameGroupMutationKey() {
  return ['api', '/api/block/pool/{pool_name}/group', 'POST'] as const
}

export function getPostApiBlockPoolPoolNameGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.pool>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['group']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.block.pool>['group']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.block.pool>['group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockPoolPoolNameGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.pool(params).group.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockPoolPoolNameGroup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['group']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.block.pool>['group']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.block.pool>['group']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBlockPoolPoolNameGroupMutationOptions<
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

export function getApiBlockPoolPoolNameGroupGroupNameQueryKey(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/block/pool/{pool_name}/group/{group_name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiBlockPoolPoolNameGroupGroupNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameQueryKey>
  >({
    queryKey: getApiBlockPoolPoolNameGroupGroupNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block
        .pool(params)
        .group(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockPoolPoolNameGroupGroupName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBlockPoolPoolNameGroupGroupNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutApiBlockPoolPoolNameGroupGroupNameMutationKey() {
  return ['api', '/api/block/pool/{pool_name}/group/{group_name}', 'PUT'] as const
}

export function getPutApiBlockPoolPoolNameGroupGroupNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockPoolPoolNameGroupGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.pool(params).group(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiBlockPoolPoolNameGroupGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.pool>['group']>['put']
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
    const mutationDefaults = getPutApiBlockPoolPoolNameGroupGroupNameMutationOptions<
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

export function getDeleteApiBlockPoolPoolNameGroupGroupNameMutationKey() {
  return ['api', '/api/block/pool/{pool_name}/group/{group_name}', 'DELETE'] as const
}

export function getDeleteApiBlockPoolPoolNameGroupGroupNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.block.pool>['group']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockPoolPoolNameGroupGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block
        .pool(params)
        .group(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiBlockPoolPoolNameGroupGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.pool>['group']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.pool>['group']>['delete']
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
    const mutationDefaults = getDeleteApiBlockPoolPoolNameGroupGroupNameMutationOptions<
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

export function getPostApiBlockPoolPoolNameGroupGroupNameImageMutationKey() {
  return ['api', '/api/block/pool/{pool_name}/group/{group_name}/image', 'POST'] as const
}

export function getPostApiBlockPoolPoolNameGroupGroupNameImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockPoolPoolNameGroupGroupNameImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block
        .pool(params)
        .group(params2)
        .image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockPoolPoolNameGroupGroupNameImage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['post']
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
    const mutationDefaults = getPostApiBlockPoolPoolNameGroupGroupNameImageMutationOptions<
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

export function getDeleteApiBlockPoolPoolNameGroupGroupNameImageMutationKey() {
  return ['api', '/api/block/pool/{pool_name}/group/{group_name}/image', 'DELETE'] as const
}

export function getDeleteApiBlockPoolPoolNameGroupGroupNameImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockPoolPoolNameGroupGroupNameImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block
        .pool(params)
        .group(params2)
        .image.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiBlockPoolPoolNameGroupGroupNameImage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.block.pool>['group']>['image']['delete']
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
    const mutationDefaults = getDeleteApiBlockPoolPoolNameGroupGroupNameImageMutationOptions<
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

export function getApiBlockPoolPoolNameGroupGroupNameSnapQueryKey(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/block/pool/{pool_name}/group/{group_name}/snap',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiBlockPoolPoolNameGroupGroupNameSnapQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameSnapQueryKey>
  >({
    queryKey: getApiBlockPoolPoolNameGroupGroupNameSnapQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block
        .pool(params)
        .group(params2)
        .snap.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockPoolPoolNameGroupGroupNameSnap<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameSnapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBlockPoolPoolNameGroupGroupNameSnapQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiBlockPoolPoolNameGroupGroupNameSnapMutationKey() {
  return ['api', '/api/block/pool/{pool_name}/group/{group_name}/snap', 'POST'] as const
}

export function getPostApiBlockPoolPoolNameGroupGroupNameSnapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockPoolPoolNameGroupGroupNameSnapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block
        .pool(params)
        .group(params2)
        .snap.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockPoolPoolNameGroupGroupNameSnap<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']['post']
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
    const mutationDefaults = getPostApiBlockPoolPoolNameGroupGroupNameSnapMutationOptions<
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

export function getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryKey(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryKey>
  >({
    queryKey: getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block
        .pool(params)
        .group(params2)
        .snap(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationKey() {
  return [
    'api',
    '/api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}',
    'PUT',
  ] as const
}

export function getPutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block
        .pool(params)
        .group(params2)
        .snap(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['put']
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
      getPutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationKey() {
  return [
    'api',
    '/api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}',
    'DELETE',
  ] as const
}

export function getDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block
        .pool(params)
        .group(params2)
        .snap(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
            >['delete']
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
      getDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackMutationKey() {
  return [
    'api',
    '/api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}/rollback',
    'POST',
  ] as const
}

export function getPostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
        >['rollback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
          >['rollback']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
        >['rollback']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
        >['rollback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block
        .pool(params)
        .group(params2)
        .snap(params3)
        .rollback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollback<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
        >['rollback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.pool>['group']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
              >['rollback']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
            >['rollback']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.block.pool>['group']>['snap']
            >['rollback']['post']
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
      getPostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiBlockPoolPoolNameNamespaceQueryKey(
  params: Parameters<typeof client.api.block.pool>[0],
) {
  return ['api', '/api/block/pool/{pool_name}/namespace', params] as const
}

export function getApiBlockPoolPoolNameNamespaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  options?: Parameters<ReturnType<typeof client.api.block.pool>['namespace']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBlockPoolPoolNameNamespaceQueryKey>
  >({
    queryKey: getApiBlockPoolPoolNameNamespaceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.block
        .pool(params)
        .namespace.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBlockPoolPoolNameNamespace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBlockPoolPoolNameNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.block.pool>['namespace']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBlockPoolPoolNameNamespaceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiBlockPoolPoolNameNamespaceMutationKey() {
  return ['api', '/api/block/pool/{pool_name}/namespace', 'POST'] as const
}

export function getPostApiBlockPoolPoolNameNamespaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.block.pool>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.block.pool>['namespace']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.block.pool>['namespace']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockPoolPoolNameNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block.pool(params).namespace.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiBlockPoolPoolNameNamespace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.block.pool>['namespace']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.block.pool>['namespace']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBlockPoolPoolNameNamespaceMutationOptions<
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

export function getDeleteApiBlockPoolPoolNameNamespaceNamespaceMutationKey() {
  return ['api', '/api/block/pool/{pool_name}/namespace/{namespace}', 'DELETE'] as const
}

export function getDeleteApiBlockPoolPoolNameNamespaceNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.block.pool>[0],
  params2: Parameters<ReturnType<typeof client.api.block.pool>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.block.pool>['namespace']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.block.pool>['namespace']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockPoolPoolNameNamespaceNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.block
        .pool(params)
        .namespace(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiBlockPoolPoolNameNamespaceNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.block.pool>[0],
  params2: () => Parameters<ReturnType<typeof client.api.block.pool>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.block.pool>['namespace']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.pool>['namespace']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.block.pool>['namespace']>['delete']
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
    const mutationDefaults = getDeleteApiBlockPoolPoolNameNamespaceNamespaceMutationOptions<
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

export function getApiCephfsQueryKey() {
  return ['api', '/api/cephfs'] as const
}

export function getApiCephfsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.cephfs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.cephfs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.cephfs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsQueryKey>
  >({
    queryKey: getApiCephfsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfs<
  TData = Extract<Awaited<ReturnType<typeof client.api.cephfs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.cephfs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cephfs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCephfsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiCephfsMutationKey() {
  return ['api', '/api/cephfs', 'POST'] as const
}

export function getPostApiCephfsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cephfs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.cephfs.post>[0]
      options?: Parameters<typeof client.api.cephfs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.cephfs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.cephfs.post>[0]
          options?: Parameters<typeof client.api.cephfs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutApiCephfsAuthMutationKey() {
  return ['api', '/api/cephfs/auth', 'PUT'] as const
}

export function getPutApiCephfsAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.auth.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cephfs.auth.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.cephfs.auth.put>[0]
      options?: Parameters<typeof client.api.cephfs.auth.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.auth.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCephfsAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.auth.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.cephfs.auth.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.cephfs.auth.put>[0]
          options?: Parameters<typeof client.api.cephfs.auth.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCephfsAuthMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiCephfsMirrorMutationKey() {
  return ['api', '/api/cephfs/mirror', 'POST'] as const
}

export function getPostApiCephfsMirrorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.mirror.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cephfs.mirror.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.cephfs.mirror.post>[0]
      options?: Parameters<typeof client.api.cephfs.mirror.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.mirror.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsMirror<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.mirror.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.cephfs.mirror.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.cephfs.mirror.post>[0]
          options?: Parameters<typeof client.api.cephfs.mirror.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsMirrorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCephfsMirrorDaemonStatusQueryKey() {
  return ['api', '/api/cephfs/mirror/daemon/status'] as const
}

export function getApiCephfsMirrorDaemonStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.cephfs.mirror.daemon.status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsMirrorDaemonStatusQueryKey>
  >({
    queryKey: getApiCephfsMirrorDaemonStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs.mirror.daemon.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsMirrorDaemonStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsMirrorDaemonStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cephfs.mirror.daemon.status.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCephfsMirrorDaemonStatusQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiCephfsMirrorDirectoryMutationKey() {
  return ['api', '/api/cephfs/mirror/directory', 'POST'] as const
}

export function getPostApiCephfsMirrorDirectoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.cephfs.mirror.directory.post>[0]
      options?: Parameters<typeof client.api.cephfs.mirror.directory.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorDirectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.mirror.directory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsMirrorDirectory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.cephfs.mirror.directory.post>[0]
          options?: Parameters<typeof client.api.cephfs.mirror.directory.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsMirrorDirectoryMutationOptions<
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

export function getDeleteApiCephfsMirrorDirectoryMutationKey() {
  return ['api', '/api/cephfs/mirror/directory', 'DELETE'] as const
}

export function getDeleteApiCephfsMirrorDirectoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.cephfs.mirror.directory.delete>[0]
      options: Parameters<typeof client.api.cephfs.mirror.directory.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsMirrorDirectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.mirror.directory.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCephfsMirrorDirectory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.cephfs.mirror.directory.delete>[0]
          options: Parameters<typeof client.api.cephfs.mirror.directory.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCephfsMirrorDirectoryMutationOptions<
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

export function getApiCephfsMirrorDirectoryFsNameQueryKey(
  params: Parameters<typeof client.api.cephfs.mirror.directory>[0],
) {
  return ['api', '/api/cephfs/mirror/directory/{fs_name}', params] as const
}

export function getApiCephfsMirrorDirectoryFsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror.directory>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror.directory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs.mirror.directory>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs.mirror.directory>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror.directory>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsMirrorDirectoryFsNameQueryKey>
  >({
    queryKey: getApiCephfsMirrorDirectoryFsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs.mirror
        .directory(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsMirrorDirectoryFsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror.directory>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror.directory>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs.mirror.directory>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror.directory>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsMirrorDirectoryFsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cephfs.mirror.directory>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCephfsMirrorDirectoryFsNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiCephfsMirrorDisableMutationKey() {
  return ['api', '/api/cephfs/mirror/disable', 'POST'] as const
}

export function getPostApiCephfsMirrorDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.mirror.disable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cephfs.mirror.disable.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.cephfs.mirror.disable.post>[0]
      options?: Parameters<typeof client.api.cephfs.mirror.disable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.mirror.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsMirrorDisable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.mirror.disable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cephfs.mirror.disable.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.cephfs.mirror.disable.post>[0]
          options?: Parameters<typeof client.api.cephfs.mirror.disable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsMirrorDisableMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiCephfsMirrorEnableMutationKey() {
  return ['api', '/api/cephfs/mirror/enable', 'POST'] as const
}

export function getPostApiCephfsMirrorEnableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.mirror.enable.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cephfs.mirror.enable.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.cephfs.mirror.enable.post>[0]
      options?: Parameters<typeof client.api.cephfs.mirror.enable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.mirror.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsMirrorEnable<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.mirror.enable.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cephfs.mirror.enable.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.cephfs.mirror.enable.post>[0]
          options?: Parameters<typeof client.api.cephfs.mirror.enable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsMirrorEnableMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiCephfsMirrorTokenMutationKey() {
  return ['api', '/api/cephfs/mirror/token', 'POST'] as const
}

export function getPostApiCephfsMirrorTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.mirror.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cephfs.mirror.token.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.cephfs.mirror.token.post>[0]
      options?: Parameters<typeof client.api.cephfs.mirror.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.mirror.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsMirrorToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.mirror.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cephfs.mirror.token.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.cephfs.mirror.token.post>[0]
          options?: Parameters<typeof client.api.cephfs.mirror.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsMirrorTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCephfsMirrorFsNameQueryKey(
  params: Parameters<typeof client.api.cephfs.mirror>[0],
) {
  return ['api', '/api/cephfs/mirror/{fs_name}', params] as const
}

export function getApiCephfsMirrorFsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs.mirror>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs.mirror>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsMirrorFsNameQueryKey>
  >({
    queryKey: getApiCephfsMirrorFsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs
        .mirror(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsMirrorFsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs.mirror>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsMirrorFsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cephfs.mirror>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCephfsMirrorFsNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiCephfsMirrorFsNameCheckpointQueryKey(
  params: Parameters<typeof client.api.cephfs.mirror>[0],
  options: Parameters<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cephfs/mirror/{fs_name}/checkpoint', params, keyArgs] as const
}

export function getApiCephfsMirrorFsNameCheckpointQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs.mirror>[0],
  options: Parameters<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsMirrorFsNameCheckpointQueryKey>
  >({
    queryKey: getApiCephfsMirrorFsNameCheckpointQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs
        .mirror(params)
        .checkpoint.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsMirrorFsNameCheckpoint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs.mirror>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsMirrorFsNameCheckpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCephfsMirrorFsNameCheckpointQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiCephfsMirrorFsNameCheckpointMutationKey() {
  return ['api', '/api/cephfs/mirror/{fs_name}/checkpoint', 'POST'] as const
}

export function getPostApiCephfsMirrorFsNameCheckpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs.mirror>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorFsNameCheckpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.mirror(params).checkpoint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsMirrorFsNameCheckpoint<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.mirror>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsMirrorFsNameCheckpointMutationOptions<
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

export function getDeleteApiCephfsMirrorFsNameCheckpointMutationKey() {
  return ['api', '/api/cephfs/mirror/{fs_name}/checkpoint', 'DELETE'] as const
}

export function getDeleteApiCephfsMirrorFsNameCheckpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs.mirror>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsMirrorFsNameCheckpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs
        .mirror(params)
        .checkpoint.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCephfsMirrorFsNameCheckpoint<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.mirror>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['delete']>[0]
          options: Parameters<
            ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['delete']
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
    const mutationDefaults = getDeleteApiCephfsMirrorFsNameCheckpointMutationOptions<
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

export function getPostApiCephfsMirrorFsNameCheckpointNowMutationKey() {
  return ['api', '/api/cephfs/mirror/{fs_name}/checkpoint/now', 'POST'] as const
}

export function getPostApiCephfsMirrorFsNameCheckpointNowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['now']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs.mirror>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['now']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['now']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['now']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorFsNameCheckpointNowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs
        .mirror(params)
        .checkpoint.now.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsMirrorFsNameCheckpointNow<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['now']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.mirror>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['now']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['now']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.cephfs.mirror>['checkpoint']['now']['post']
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
    const mutationDefaults = getPostApiCephfsMirrorFsNameCheckpointNowMutationOptions<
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

export function getApiCephfsMirrorFsNameStatusQueryKey(
  params: Parameters<typeof client.api.cephfs.mirror>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs.mirror>['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cephfs/mirror/{fs_name}/status', params, keyArgs] as const
}

export function getApiCephfsMirrorFsNameStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs.mirror>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs.mirror>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsMirrorFsNameStatusQueryKey>
  >({
    queryKey: getApiCephfsMirrorFsNameStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs
        .mirror(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsMirrorFsNameStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs.mirror>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.mirror>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsMirrorFsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cephfs.mirror>['status']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCephfsMirrorFsNameStatusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteApiCephfsMirrorFsNamePeerUuidMutationKey() {
  return ['api', '/api/cephfs/mirror/{fs_name}/{peer_uuid}', 'DELETE'] as const
}

export function getDeleteApiCephfsMirrorFsNamePeerUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.mirror>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cephfs.mirror>[0],
  params2: Parameters<ReturnType<typeof client.api.cephfs.mirror>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.mirror>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.cephfs.mirror>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.cephfs.mirror>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsMirrorFsNamePeerUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.mirror(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCephfsMirrorFsNamePeerUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.mirror>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.mirror>[0],
  params2: () => Parameters<ReturnType<typeof client.api.cephfs.mirror>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.mirror>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.api.cephfs.mirror>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.api.cephfs.mirror>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCephfsMirrorFsNamePeerUuidMutationOptions<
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

export function getDeleteApiCephfsRemoveNameMutationKey() {
  return ['api', '/api/cephfs/remove/{name}', 'DELETE'] as const
}

export function getDeleteApiCephfsRemoveNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.remove>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs.remove>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.remove>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.cephfs.remove>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.cephfs.remove>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsRemoveNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.remove(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCephfsRemoveName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.remove>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.remove>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.remove>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.cephfs.remove>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.cephfs.remove>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCephfsRemoveNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutApiCephfsRenameMutationKey() {
  return ['api', '/api/cephfs/rename', 'PUT'] as const
}

export function getPutApiCephfsRenameMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.rename.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cephfs.rename.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.cephfs.rename.put>[0]
      options?: Parameters<typeof client.api.cephfs.rename.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.rename.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCephfsRename<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.rename.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.cephfs.rename.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.cephfs.rename.put>[0]
          options?: Parameters<typeof client.api.cephfs.rename.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCephfsRenameMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiCephfsSnapshotScheduleMutationKey() {
  return ['api', '/api/cephfs/snapshot/schedule', 'POST'] as const
}

export function getPostApiCephfsSnapshotScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.snapshot.schedule.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cephfs.snapshot.schedule.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.cephfs.snapshot.schedule.post>[0]
      options?: Parameters<typeof client.api.cephfs.snapshot.schedule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSnapshotScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.snapshot.schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsSnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.snapshot.schedule.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cephfs.snapshot.schedule.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.cephfs.snapshot.schedule.post>[0]
          options?: Parameters<typeof client.api.cephfs.snapshot.schedule.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsSnapshotScheduleMutationOptions<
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

export function getApiCephfsSnapshotScheduleFsQueryKey(
  params: Parameters<typeof client.api.cephfs.snapshot.schedule>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs.snapshot.schedule>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cephfs/snapshot/schedule/{fs}', params, keyArgs] as const
}

export function getApiCephfsSnapshotScheduleFsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs.snapshot.schedule>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs.snapshot.schedule>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsSnapshotScheduleFsQueryKey>
  >({
    queryKey: getApiCephfsSnapshotScheduleFsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs.snapshot
        .schedule(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsSnapshotScheduleFs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs.snapshot.schedule>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsSnapshotScheduleFsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cephfs.snapshot.schedule>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCephfsSnapshotScheduleFsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiCephfsSnapshotScheduleFsPathMutationKey() {
  return ['api', '/api/cephfs/snapshot/schedule/{fs}/{path}', 'PUT'] as const
}

export function getPutApiCephfsSnapshotScheduleFsPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cephfs.snapshot.schedule>[0],
  params2: Parameters<ReturnType<typeof client.api.cephfs.snapshot.schedule>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsSnapshotScheduleFsPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.snapshot
        .schedule(params)(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCephfsSnapshotScheduleFsPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.snapshot.schedule>[0],
  params2: () => Parameters<ReturnType<typeof client.api.cephfs.snapshot.schedule>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['put']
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
    const mutationDefaults = getPutApiCephfsSnapshotScheduleFsPathMutationOptions<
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

export function getPostApiCephfsSnapshotScheduleFsPathActivateMutationKey() {
  return ['api', '/api/cephfs/snapshot/schedule/{fs}/{path}/activate', 'POST'] as const
}

export function getPostApiCephfsSnapshotScheduleFsPathActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['activate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cephfs.snapshot.schedule>[0],
  params2: Parameters<ReturnType<typeof client.api.cephfs.snapshot.schedule>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['activate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['activate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSnapshotScheduleFsPathActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.snapshot
        .schedule(params)(params2)
        .activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsSnapshotScheduleFsPathActivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['activate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.snapshot.schedule>[0],
  params2: () => Parameters<ReturnType<typeof client.api.cephfs.snapshot.schedule>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['activate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['activate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['activate']['post']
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
    const mutationDefaults = getPostApiCephfsSnapshotScheduleFsPathActivateMutationOptions<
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

export function getPostApiCephfsSnapshotScheduleFsPathDeactivateMutationKey() {
  return ['api', '/api/cephfs/snapshot/schedule/{fs}/{path}/deactivate', 'POST'] as const
}

export function getPostApiCephfsSnapshotScheduleFsPathDeactivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['deactivate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cephfs.snapshot.schedule>[0],
  params2: Parameters<ReturnType<typeof client.api.cephfs.snapshot.schedule>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['deactivate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['deactivate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['deactivate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSnapshotScheduleFsPathDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.snapshot
        .schedule(params)(params2)
        .deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsSnapshotScheduleFsPathDeactivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['deactivate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.snapshot.schedule>[0],
  params2: () => Parameters<ReturnType<typeof client.api.cephfs.snapshot.schedule>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.cephfs.snapshot.schedule>
              >['deactivate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['deactivate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.cephfs.snapshot.schedule>>['deactivate']['post']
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
    const mutationDefaults = getPostApiCephfsSnapshotScheduleFsPathDeactivateMutationOptions<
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

export function getDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotMutationKey() {
  return ['api', '/api/cephfs/snapshot/schedule/{fs}/{path}/delete_snapshot', 'DELETE'] as const
}

export function getDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.cephfs.snapshot.schedule>
        >['delete_snapshot']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cephfs.snapshot.schedule>[0],
  params2: Parameters<ReturnType<typeof client.api.cephfs.snapshot.schedule>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.cephfs.snapshot.schedule>
          >['delete_snapshot']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.cephfs.snapshot.schedule>
        >['delete_snapshot']['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.api.cephfs.snapshot.schedule>
        >['delete_snapshot']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.snapshot
        .schedule(params)(params2)
        .delete_snapshot.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.cephfs.snapshot.schedule>
        >['delete_snapshot']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.snapshot.schedule>[0],
  params2: () => Parameters<ReturnType<typeof client.api.cephfs.snapshot.schedule>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.cephfs.snapshot.schedule>
              >['delete_snapshot']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.cephfs.snapshot.schedule>
            >['delete_snapshot']['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<typeof client.api.cephfs.snapshot.schedule>
            >['delete_snapshot']['delete']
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
    const mutationDefaults = getDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotMutationOptions<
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

export function getPostApiCephfsSubvolumeMutationKey() {
  return ['api', '/api/cephfs/subvolume', 'POST'] as const
}

export function getPostApiCephfsSubvolumeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.subvolume.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cephfs.subvolume.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.cephfs.subvolume.post>[0]
      options?: Parameters<typeof client.api.cephfs.subvolume.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSubvolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.subvolume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsSubvolume<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cephfs.subvolume.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cephfs.subvolume.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.cephfs.subvolume.post>[0]
          options?: Parameters<typeof client.api.cephfs.subvolume.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsSubvolumeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiCephfsSubvolumeGroupMutationKey() {
  return ['api', '/api/cephfs/subvolume/group', 'POST'] as const
}

export function getPostApiCephfsSubvolumeGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.subvolume.group.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cephfs.subvolume.group.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.cephfs.subvolume.group.post>[0]
      options?: Parameters<typeof client.api.cephfs.subvolume.group.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSubvolumeGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.subvolume.group.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsSubvolumeGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.subvolume.group.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cephfs.subvolume.group.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.cephfs.subvolume.group.post>[0]
          options?: Parameters<typeof client.api.cephfs.subvolume.group.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsSubvolumeGroupMutationOptions<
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

export function getApiCephfsSubvolumeGroupVolNameQueryKey(
  params: Parameters<typeof client.api.cephfs.subvolume.group>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cephfs/subvolume/group/{vol_name}', params, keyArgs] as const
}

export function getApiCephfsSubvolumeGroupVolNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs.subvolume.group>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeGroupVolNameQueryKey>
  >({
    queryKey: getApiCephfsSubvolumeGroupVolNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs.subvolume
        .group(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsSubvolumeGroupVolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume.group>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsSubvolumeGroupVolNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCephfsSubvolumeGroupVolNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiCephfsSubvolumeGroupVolNameMutationKey() {
  return ['api', '/api/cephfs/subvolume/group/{vol_name}', 'PUT'] as const
}

export function getPutApiCephfsSubvolumeGroupVolNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs.subvolume.group>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsSubvolumeGroupVolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.subvolume.group(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCephfsSubvolumeGroupVolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume.group>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCephfsSubvolumeGroupVolNameMutationOptions<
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

export function getDeleteApiCephfsSubvolumeGroupVolNameMutationKey() {
  return ['api', '/api/cephfs/subvolume/group/{vol_name}', 'DELETE'] as const
}

export function getDeleteApiCephfsSubvolumeGroupVolNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs.subvolume.group>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsSubvolumeGroupVolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.subvolume.group(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCephfsSubvolumeGroupVolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume.group>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCephfsSubvolumeGroupVolNameMutationOptions<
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

export function getApiCephfsSubvolumeGroupVolNameInfoQueryKey(
  params: Parameters<typeof client.api.cephfs.subvolume.group>[0],
  options: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cephfs/subvolume/group/{vol_name}/info', params, keyArgs] as const
}

export function getApiCephfsSubvolumeGroupVolNameInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs.subvolume.group>[0],
  options: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeGroupVolNameInfoQueryKey>
  >({
    queryKey: getApiCephfsSubvolumeGroupVolNameInfoQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs.subvolume
        .group(params)
        .info.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsSubvolumeGroupVolNameInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['info']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume.group>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.group>['info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsSubvolumeGroupVolNameInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.cephfs.subvolume.group>['info']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCephfsSubvolumeGroupVolNameInfoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiCephfsSubvolumeSnapshotMutationKey() {
  return ['api', '/api/cephfs/subvolume/snapshot', 'POST'] as const
}

export function getPostApiCephfsSubvolumeSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.cephfs.subvolume.snapshot.post>[0]
      options?: Parameters<typeof client.api.cephfs.subvolume.snapshot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSubvolumeSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.subvolume.snapshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsSubvolumeSnapshot<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.cephfs.subvolume.snapshot.post>[0]
          options?: Parameters<typeof client.api.cephfs.subvolume.snapshot.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsSubvolumeSnapshotMutationOptions<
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

export function getPostApiCephfsSubvolumeSnapshotCloneMutationKey() {
  return ['api', '/api/cephfs/subvolume/snapshot/clone', 'POST'] as const
}

export function getPostApiCephfsSubvolumeSnapshotCloneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.clone.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.clone.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.cephfs.subvolume.snapshot.clone.post>[0]
      options?: Parameters<typeof client.api.cephfs.subvolume.snapshot.clone.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSubvolumeSnapshotCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.subvolume.snapshot.clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsSubvolumeSnapshotClone<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.clone.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.clone.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.cephfs.subvolume.snapshot.clone.post>[0]
          options?: Parameters<typeof client.api.cephfs.subvolume.snapshot.clone.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsSubvolumeSnapshotCloneMutationOptions<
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

export function getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryKey(
  params: Parameters<typeof client.api.cephfs.subvolume.snapshot>[0],
  params2: Parameters<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs.subvolume.snapshot>[0],
  params2: Parameters<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryKey>
  >({
    queryKey: getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs.subvolume
        .snapshot(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsSubvolumeSnapshotVolNameSubvolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume.snapshot>[0],
  params2: () => Parameters<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteApiCephfsSubvolumeSnapshotVolNameSubvolNameMutationKey() {
  return ['api', '/api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}', 'DELETE'] as const
}

export function getDeleteApiCephfsSubvolumeSnapshotVolNameSubvolNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cephfs.subvolume.snapshot>[0],
  params2: Parameters<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsSubvolumeSnapshotVolNameSubvolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.subvolume
        .snapshot(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCephfsSubvolumeSnapshotVolNameSubvolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume.snapshot>[0],
  params2: () => Parameters<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['delete']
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
    const mutationDefaults = getDeleteApiCephfsSubvolumeSnapshotVolNameSubvolNameMutationOptions<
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

export function getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryKey(
  params: Parameters<typeof client.api.cephfs.subvolume.snapshot>[0],
  params2: Parameters<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['info']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}/info',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['info']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs.subvolume.snapshot>[0],
  params2: Parameters<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['info']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['info']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryKey>
  >({
    queryKey: getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs.subvolume
        .snapshot(params)(params2)
        .info.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['info']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['info']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume.snapshot>[0],
  params2: () => Parameters<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['info']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.cephfs.subvolume.snapshot>>['info']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiCephfsSubvolumeVolNameQueryKey(
  params: Parameters<typeof client.api.cephfs.subvolume>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cephfs/subvolume/{vol_name}', params, keyArgs] as const
}

export function getApiCephfsSubvolumeVolNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs.subvolume>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeVolNameQueryKey>
  >({
    queryKey: getApiCephfsSubvolumeVolNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs
        .subvolume(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsSubvolumeVolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsSubvolumeVolNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCephfsSubvolumeVolNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiCephfsSubvolumeVolNameMutationKey() {
  return ['api', '/api/cephfs/subvolume/{vol_name}', 'PUT'] as const
}

export function getPutApiCephfsSubvolumeVolNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs.subvolume>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsSubvolumeVolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.subvolume(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCephfsSubvolumeVolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCephfsSubvolumeVolNameMutationOptions<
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

export function getDeleteApiCephfsSubvolumeVolNameMutationKey() {
  return ['api', '/api/cephfs/subvolume/{vol_name}', 'DELETE'] as const
}

export function getDeleteApiCephfsSubvolumeVolNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs.subvolume>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsSubvolumeVolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs.subvolume(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCephfsSubvolumeVolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCephfsSubvolumeVolNameMutationOptions<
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

export function getApiCephfsSubvolumeVolNameExistsQueryKey(
  params: Parameters<typeof client.api.cephfs.subvolume>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['exists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cephfs/subvolume/{vol_name}/exists', params, keyArgs] as const
}

export function getApiCephfsSubvolumeVolNameExistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['exists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['exists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs.subvolume>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['exists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['exists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeVolNameExistsQueryKey>
  >({
    queryKey: getApiCephfsSubvolumeVolNameExistsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs
        .subvolume(params)
        .exists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsSubvolumeVolNameExists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['exists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['exists']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['exists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsSubvolumeVolNameExistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['exists']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCephfsSubvolumeVolNameExistsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiCephfsSubvolumeVolNameInfoQueryKey(
  params: Parameters<typeof client.api.cephfs.subvolume>[0],
  options: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cephfs/subvolume/{vol_name}/info', params, keyArgs] as const
}

export function getApiCephfsSubvolumeVolNameInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs.subvolume>[0],
  options: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeVolNameInfoQueryKey>
  >({
    queryKey: getApiCephfsSubvolumeVolNameInfoQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs
        .subvolume(params)
        .info.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsSubvolumeVolNameInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['info']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsSubvolumeVolNameInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.cephfs.subvolume>['info']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCephfsSubvolumeVolNameInfoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryKey(
  params: Parameters<typeof client.api.cephfs.subvolume>[0],
  options: Parameters<
    ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cephfs/subvolume/{vol_name}/snapshot-visibility', params, keyArgs] as const
}

export function getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs.subvolume>[0],
  options: Parameters<
    ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryKey>
  >({
    queryKey: getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cephfs
        .subvolume(params)
        ['snapshot-visibility'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsSubvolumeVolNameSnapshotVisibility<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutApiCephfsSubvolumeVolNameSnapshotVisibilityMutationKey() {
  return ['api', '/api/cephfs/subvolume/{vol_name}/snapshot-visibility', 'PUT'] as const
}

export function getPutApiCephfsSubvolumeVolNameSnapshotVisibilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs.subvolume>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsSubvolumeVolNameSnapshotVisibilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs
        .subvolume(params)
        ['snapshot-visibility'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCephfsSubvolumeVolNameSnapshotVisibility<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs.subvolume>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.cephfs.subvolume>['snapshot-visibility']['put']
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
    const mutationDefaults = getPutApiCephfsSubvolumeVolNameSnapshotVisibilityMutationOptions<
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

export function getApiCephfsFsIdQueryKey(params: Parameters<typeof client.api.cephfs>[0]) {
  return ['api', '/api/cephfs/{fs_id}', params] as const
}

export function getApiCephfsFsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.cephfs>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdQueryKey>
  >({
    queryKey: getApiCephfsFsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cephfs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsFsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsFsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cephfs>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCephfsFsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteApiCephfsFsIdClientClientIdMutationKey() {
  return ['api', '/api/cephfs/{fs_id}/client/{client_id}', 'DELETE'] as const
}

export function getDeleteApiCephfsFsIdClientClientIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cephfs>['client']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cephfs>[0],
  params2: Parameters<ReturnType<typeof client.api.cephfs>['client']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cephfs>['client']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.cephfs>['client']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.cephfs>['client']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsFsIdClientClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs(params).client(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCephfsFsIdClientClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cephfs>['client']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  params2: () => Parameters<ReturnType<typeof client.api.cephfs>['client']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cephfs>['client']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.api.cephfs>['client']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.cephfs>['client']>['delete']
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
    const mutationDefaults = getDeleteApiCephfsFsIdClientClientIdMutationOptions<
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

export function getApiCephfsFsIdClientsQueryKey(params: Parameters<typeof client.api.cephfs>[0]) {
  return ['api', '/api/cephfs/{fs_id}/clients', params] as const
}

export function getApiCephfsFsIdClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs>['clients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['clients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdClientsQueryKey>
  >({
    queryKey: getApiCephfsFsIdClientsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cephfs(params)
        .clients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsFsIdClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['clients']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['clients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsFsIdClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cephfs>['clients']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCephfsFsIdClientsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiCephfsFsIdGetRootDirectoryQueryKey(
  params: Parameters<typeof client.api.cephfs>[0],
) {
  return ['api', '/api/cephfs/{fs_id}/get_root_directory', params] as const
}

export function getApiCephfsFsIdGetRootDirectoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['get_root_directory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['get_root_directory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs>['get_root_directory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['get_root_directory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdGetRootDirectoryQueryKey>
  >({
    queryKey: getApiCephfsFsIdGetRootDirectoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cephfs(params)
        .get_root_directory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsFsIdGetRootDirectory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['get_root_directory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['get_root_directory']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['get_root_directory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsFsIdGetRootDirectoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cephfs>['get_root_directory']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCephfsFsIdGetRootDirectoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiCephfsFsIdLsDirQueryKey(
  params: Parameters<typeof client.api.cephfs>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs>['ls_dir']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cephfs/{fs_id}/ls_dir', params, keyArgs] as const
}

export function getApiCephfsFsIdLsDirQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['ls_dir']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['ls_dir']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs>['ls_dir']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['ls_dir']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdLsDirQueryKey>
  >({
    queryKey: getApiCephfsFsIdLsDirQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cephfs(params)
        .ls_dir.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsFsIdLsDir<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['ls_dir']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['ls_dir']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['ls_dir']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsFsIdLsDirQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cephfs>['ls_dir']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCephfsFsIdLsDirQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiCephfsFsIdMdsCountersQueryKey(
  params: Parameters<typeof client.api.cephfs>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs>['mds_counters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cephfs/{fs_id}/mds_counters', params, keyArgs] as const
}

export function getApiCephfsFsIdMdsCountersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['mds_counters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['mds_counters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs>[0],
  options?: Parameters<ReturnType<typeof client.api.cephfs>['mds_counters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['mds_counters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdMdsCountersQueryKey>
  >({
    queryKey: getApiCephfsFsIdMdsCountersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cephfs(params)
        .mds_counters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsFsIdMdsCounters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['mds_counters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['mds_counters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['mds_counters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsFsIdMdsCountersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cephfs>['mds_counters']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCephfsFsIdMdsCountersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiCephfsFsIdQuotaQueryKey(
  params: Parameters<typeof client.api.cephfs>[0],
  options: Parameters<ReturnType<typeof client.api.cephfs>['quota']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cephfs/{fs_id}/quota', params, keyArgs] as const
}

export function getApiCephfsFsIdQuotaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['quota']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs>[0],
  options: Parameters<ReturnType<typeof client.api.cephfs>['quota']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['quota']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdQuotaQueryKey>
  >({
    queryKey: getApiCephfsFsIdQuotaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cephfs(params)
        .quota.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsFsIdQuota<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['quota']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['quota']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsFsIdQuotaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.cephfs>['quota']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCephfsFsIdQuotaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiCephfsFsIdQuotaMutationKey() {
  return ['api', '/api/cephfs/{fs_id}/quota', 'PUT'] as const
}

export function getPutApiCephfsFsIdQuotaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['quota']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['quota']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cephfs>['quota']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.cephfs>['quota']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsFsIdQuotaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs(params).quota.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCephfsFsIdQuota<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['quota']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['quota']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.cephfs>['quota']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.cephfs>['quota']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCephfsFsIdQuotaMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutApiCephfsFsIdRenamePathMutationKey() {
  return ['api', '/api/cephfs/{fs_id}/rename-path', 'PUT'] as const
}

export function getPutApiCephfsFsIdRenamePathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['rename-path']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['rename-path']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cephfs>['rename-path']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.cephfs>['rename-path']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsFsIdRenamePathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs(params)['rename-path'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCephfsFsIdRenamePath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['rename-path']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['rename-path']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.cephfs>['rename-path']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.cephfs>['rename-path']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCephfsFsIdRenamePathMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiCephfsFsIdSnapshotMutationKey() {
  return ['api', '/api/cephfs/{fs_id}/snapshot', 'POST'] as const
}

export function getPostApiCephfsFsIdSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['snapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['snapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cephfs>['snapshot']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.cephfs>['snapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsFsIdSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs(params).snapshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsFsIdSnapshot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['snapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['snapshot']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.cephfs>['snapshot']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.cephfs>['snapshot']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsFsIdSnapshotMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiCephfsFsIdSnapshotMutationKey() {
  return ['api', '/api/cephfs/{fs_id}/snapshot', 'DELETE'] as const
}

export function getDeleteApiCephfsFsIdSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['snapshot']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['snapshot']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.cephfs>['snapshot']['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.cephfs>['snapshot']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsFsIdSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs(params).snapshot.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCephfsFsIdSnapshot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['snapshot']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['snapshot']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.cephfs>['snapshot']['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.cephfs>['snapshot']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCephfsFsIdSnapshotMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCephfsFsIdStatfsQueryKey(
  params: Parameters<typeof client.api.cephfs>[0],
  options: Parameters<ReturnType<typeof client.api.cephfs>['statfs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cephfs/{fs_id}/statfs', params, keyArgs] as const
}

export function getApiCephfsFsIdStatfsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['statfs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['statfs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cephfs>[0],
  options: Parameters<ReturnType<typeof client.api.cephfs>['statfs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['statfs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdStatfsQueryKey>
  >({
    queryKey: getApiCephfsFsIdStatfsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cephfs(params)
        .statfs.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCephfsFsIdStatfs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['statfs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['statfs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['statfs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCephfsFsIdStatfsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.cephfs>['statfs']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCephfsFsIdStatfsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiCephfsFsIdTreeMutationKey() {
  return ['api', '/api/cephfs/{fs_id}/tree', 'POST'] as const
}

export function getPostApiCephfsFsIdTreeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['tree']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['tree']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cephfs>['tree']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.cephfs>['tree']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsFsIdTreeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs(params).tree.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsFsIdTree<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['tree']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['tree']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.cephfs>['tree']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.cephfs>['tree']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsFsIdTreeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiCephfsFsIdTreeMutationKey() {
  return ['api', '/api/cephfs/{fs_id}/tree', 'DELETE'] as const
}

export function getDeleteApiCephfsFsIdTreeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['tree']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['tree']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.cephfs>['tree']['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.cephfs>['tree']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsFsIdTreeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs(params).tree.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCephfsFsIdTree<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['tree']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['tree']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.cephfs>['tree']['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.cephfs>['tree']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCephfsFsIdTreeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiCephfsFsIdUnlinkMutationKey() {
  return ['api', '/api/cephfs/{fs_id}/unlink', 'DELETE'] as const
}

export function getDeleteApiCephfsFsIdUnlinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['unlink']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['unlink']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.cephfs>['unlink']['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.cephfs>['unlink']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsFsIdUnlinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs(params).unlink.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCephfsFsIdUnlink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['unlink']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['unlink']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.cephfs>['unlink']['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.cephfs>['unlink']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCephfsFsIdUnlinkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiCephfsFsIdWriteToFileMutationKey() {
  return ['api', '/api/cephfs/{fs_id}/write_to_file', 'POST'] as const
}

export function getPostApiCephfsFsIdWriteToFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['write_to_file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cephfs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['write_to_file']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cephfs>['write_to_file']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.cephfs>['write_to_file']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsFsIdWriteToFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cephfs(params).write_to_file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCephfsFsIdWriteToFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['write_to_file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cephfs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cephfs>['write_to_file']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.cephfs>['write_to_file']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.cephfs>['write_to_file']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCephfsFsIdWriteToFileMutationOptions<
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

export function getApiClusterQueryKey() {
  return ['api', '/api/cluster'] as const
}

export function getApiClusterQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.cluster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.get>>['error'], null>,
>(options?: Parameters<typeof client.api.cluster.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.cluster.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiClusterQueryKey>
  >({
    queryKey: getApiClusterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cluster.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCluster<
  TData = Extract<Awaited<ReturnType<typeof client.api.cluster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.cluster.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cluster.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClusterQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiClusterMutationKey() {
  return ['api', '/api/cluster', 'PUT'] as const
}

export function getPutApiClusterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cluster.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.cluster.put>[0]
      options?: Parameters<typeof client.api.cluster.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cluster.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCluster<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.cluster.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.cluster.put>[0]
          options?: Parameters<typeof client.api.cluster.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiClusterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiClusterUpgradeQueryKey(
  options?: Parameters<typeof client.api.cluster.upgrade.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cluster/upgrade', keyArgs] as const
}

export function getApiClusterUpgradeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cluster.upgrade.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.upgrade.get>>['error'], null>,
>(options?: Parameters<typeof client.api.cluster.upgrade.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.cluster.upgrade.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiClusterUpgradeQueryKey>
  >({
    queryKey: getApiClusterUpgradeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cluster.upgrade.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClusterUpgrade<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cluster.upgrade.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.upgrade.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cluster.upgrade.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClusterUpgradeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cluster.upgrade.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClusterUpgradeQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiClusterUpgradePauseMutationKey() {
  return ['api', '/api/cluster/upgrade/pause', 'PUT'] as const
}

export function getPutApiClusterUpgradePauseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.upgrade.pause.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cluster.upgrade.pause.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.cluster.upgrade.pause.put>[0]
      options?: Parameters<typeof client.api.cluster.upgrade.pause.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiClusterUpgradePauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cluster.upgrade.pause.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiClusterUpgradePause<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.upgrade.pause.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cluster.upgrade.pause.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.cluster.upgrade.pause.put>[0]
          options?: Parameters<typeof client.api.cluster.upgrade.pause.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiClusterUpgradePauseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutApiClusterUpgradeResumeMutationKey() {
  return ['api', '/api/cluster/upgrade/resume', 'PUT'] as const
}

export function getPutApiClusterUpgradeResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cluster.upgrade.resume.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cluster.upgrade.resume.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.cluster.upgrade.resume.put>[0]
      options?: Parameters<typeof client.api.cluster.upgrade.resume.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiClusterUpgradeResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cluster.upgrade.resume.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiClusterUpgradeResume<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cluster.upgrade.resume.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cluster.upgrade.resume.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.cluster.upgrade.resume.put>[0]
          options?: Parameters<typeof client.api.cluster.upgrade.resume.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiClusterUpgradeResumeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiClusterUpgradeStartMutationKey() {
  return ['api', '/api/cluster/upgrade/start', 'POST'] as const
}

export function getPostApiClusterUpgradeStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cluster.upgrade.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cluster.upgrade.start.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.cluster.upgrade.start.post>[0]
      options?: Parameters<typeof client.api.cluster.upgrade.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClusterUpgradeStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cluster.upgrade.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiClusterUpgradeStart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cluster.upgrade.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cluster.upgrade.start.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.cluster.upgrade.start.post>[0]
          options?: Parameters<typeof client.api.cluster.upgrade.start.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiClusterUpgradeStartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiClusterUpgradeStatusQueryKey() {
  return ['api', '/api/cluster/upgrade/status'] as const
}

export function getApiClusterUpgradeStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cluster.upgrade.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cluster.upgrade.status.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.cluster.upgrade.status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cluster.upgrade.status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClusterUpgradeStatusQueryKey>
  >({
    queryKey: getApiClusterUpgradeStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cluster.upgrade.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClusterUpgradeStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cluster.upgrade.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cluster.upgrade.status.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cluster.upgrade.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClusterUpgradeStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cluster.upgrade.status.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClusterUpgradeStatusQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiClusterUpgradeStopMutationKey() {
  return ['api', '/api/cluster/upgrade/stop', 'PUT'] as const
}

export function getPutApiClusterUpgradeStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.upgrade.stop.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cluster.upgrade.stop.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.cluster.upgrade.stop.put>[0]
      options?: Parameters<typeof client.api.cluster.upgrade.stop.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiClusterUpgradeStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cluster.upgrade.stop.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiClusterUpgradeStop<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.upgrade.stop.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cluster.upgrade.stop.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.cluster.upgrade.stop.put>[0]
          options?: Parameters<typeof client.api.cluster.upgrade.stop.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiClusterUpgradeStopMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiClusterUserQueryKey() {
  return ['api', '/api/cluster/user'] as const
}

export function getApiClusterUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.cluster.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.user.get>>['error'], null>,
>(options?: Parameters<typeof client.api.cluster.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.cluster.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiClusterUserQueryKey>
  >({
    queryKey: getApiClusterUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cluster.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClusterUser<
  TData = Extract<Awaited<ReturnType<typeof client.api.cluster.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.cluster.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiClusterUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cluster.user.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClusterUserQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiClusterUserMutationKey() {
  return ['api', '/api/cluster/user', 'PUT'] as const
}

export function getPutApiClusterUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cluster.user.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.cluster.user.put>[0]
      options?: Parameters<typeof client.api.cluster.user.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiClusterUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cluster.user.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiClusterUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.cluster.user.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.cluster.user.put>[0]
          options?: Parameters<typeof client.api.cluster.user.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiClusterUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiClusterUserMutationKey() {
  return ['api', '/api/cluster/user', 'POST'] as const
}

export function getPostApiClusterUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cluster.user.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.cluster.user.post>[0]
      options?: Parameters<typeof client.api.cluster.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClusterUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cluster.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiClusterUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.cluster.user.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.cluster.user.post>[0]
          options?: Parameters<typeof client.api.cluster.user.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiClusterUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiClusterUserExportMutationKey() {
  return ['api', '/api/cluster/user/export', 'POST'] as const
}

export function getPostApiClusterUserExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.user.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cluster.user.export.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.cluster.user.export.post>[0]
      options?: Parameters<typeof client.api.cluster.user.export.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClusterUserExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cluster.user.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiClusterUserExport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster.user.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cluster.user.export.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.cluster.user.export.post>[0]
          options?: Parameters<typeof client.api.cluster.user.export.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiClusterUserExportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiClusterUserUserEntitiesMutationKey() {
  return ['api', '/api/cluster/user/{user_entities}', 'DELETE'] as const
}

export function getDeleteApiClusterUserUserEntitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cluster.user>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cluster.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cluster.user>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.cluster.user>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.cluster.user>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiClusterUserUserEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cluster.user(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiClusterUserUserEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cluster.user>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cluster.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cluster.user>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.cluster.user>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.cluster.user>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiClusterUserUserEntitiesMutationOptions<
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

export function getApiClusterConfQueryKey() {
  return ['api', '/api/cluster_conf'] as const
}

export function getApiClusterConfQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.cluster_conf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster_conf.get>>['error'], null>,
>(options?: Parameters<typeof client.api.cluster_conf.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.cluster_conf.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiClusterConfQueryKey>
  >({
    queryKey: getApiClusterConfQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cluster_conf.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClusterConf<
  TData = Extract<Awaited<ReturnType<typeof client.api.cluster_conf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster_conf.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.cluster_conf.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiClusterConfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cluster_conf.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClusterConfQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiClusterConfMutationKey() {
  return ['api', '/api/cluster_conf', 'PUT'] as const
}

export function getPutApiClusterConfMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster_conf.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cluster_conf.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.cluster_conf.put>[0]
      options?: Parameters<typeof client.api.cluster_conf.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiClusterConfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cluster_conf.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiClusterConf<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster_conf.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.cluster_conf.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.cluster_conf.put>[0]
          options?: Parameters<typeof client.api.cluster_conf.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiClusterConfMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiClusterConfMutationKey() {
  return ['api', '/api/cluster_conf', 'POST'] as const
}

export function getPostApiClusterConfMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster_conf.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cluster_conf.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.cluster_conf.post>[0]
      options?: Parameters<typeof client.api.cluster_conf.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClusterConfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cluster_conf.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiClusterConf<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster_conf.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.cluster_conf.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.cluster_conf.post>[0]
          options?: Parameters<typeof client.api.cluster_conf.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiClusterConfMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiClusterConfFilterQueryKey(
  options?: Parameters<typeof client.api.cluster_conf.filter.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cluster_conf/filter', keyArgs] as const
}

export function getApiClusterConfFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cluster_conf.filter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster_conf.filter.get>>['error'], null>,
>(options?: Parameters<typeof client.api.cluster_conf.filter.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cluster_conf.filter.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClusterConfFilterQueryKey>
  >({
    queryKey: getApiClusterConfFilterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cluster_conf.filter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClusterConfFilter<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cluster_conf.filter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cluster_conf.filter.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cluster_conf.filter.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClusterConfFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cluster_conf.filter.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClusterConfFilterQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiClusterConfNameQueryKey(
  params: Parameters<typeof client.api.cluster_conf>[0],
) {
  return ['api', '/api/cluster_conf/{name}', params] as const
}

export function getApiClusterConfNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cluster_conf>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cluster_conf>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cluster_conf>[0],
  options?: Parameters<ReturnType<typeof client.api.cluster_conf>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cluster_conf>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClusterConfNameQueryKey>
  >({
    queryKey: getApiClusterConfNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cluster_conf(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClusterConfName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cluster_conf>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cluster_conf>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.cluster_conf>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cluster_conf>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClusterConfNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cluster_conf>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClusterConfNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteApiClusterConfNameMutationKey() {
  return ['api', '/api/cluster_conf/{name}', 'DELETE'] as const
}

export function getDeleteApiClusterConfNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cluster_conf>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cluster_conf>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cluster_conf>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.cluster_conf>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.cluster_conf>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiClusterConfNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cluster_conf(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiClusterConfName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cluster_conf>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.cluster_conf>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cluster_conf>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.cluster_conf>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.cluster_conf>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiClusterConfNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCrushRuleQueryKey() {
  return ['api', '/api/crush_rule'] as const
}

export function getApiCrushRuleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.crush_rule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.crush_rule.get>>['error'], null>,
>(options?: Parameters<typeof client.api.crush_rule.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.crush_rule.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCrushRuleQueryKey>
  >({
    queryKey: getApiCrushRuleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.crush_rule.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCrushRule<
  TData = Extract<Awaited<ReturnType<typeof client.api.crush_rule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.crush_rule.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.crush_rule.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCrushRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.crush_rule.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCrushRuleQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiCrushRuleMutationKey() {
  return ['api', '/api/crush_rule', 'POST'] as const
}

export function getPostApiCrushRuleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.crush_rule.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.crush_rule.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.crush_rule.post>[0]
      options?: Parameters<typeof client.api.crush_rule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCrushRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.crush_rule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCrushRule<
  TError = Exclude<Awaited<ReturnType<typeof client.api.crush_rule.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.crush_rule.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.crush_rule.post>[0]
          options?: Parameters<typeof client.api.crush_rule.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCrushRuleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCrushRuleNameQueryKey(params: Parameters<typeof client.api.crush_rule>[0]) {
  return ['api', '/api/crush_rule/{name}', params] as const
}

export function getApiCrushRuleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.crush_rule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.crush_rule>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.crush_rule>[0],
  options?: Parameters<ReturnType<typeof client.api.crush_rule>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.crush_rule>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCrushRuleNameQueryKey>
  >({
    queryKey: getApiCrushRuleNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .crush_rule(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCrushRuleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.crush_rule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.crush_rule>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.crush_rule>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.crush_rule>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCrushRuleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.crush_rule>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCrushRuleNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteApiCrushRuleNameMutationKey() {
  return ['api', '/api/crush_rule/{name}', 'DELETE'] as const
}

export function getDeleteApiCrushRuleNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.crush_rule>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.crush_rule>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.crush_rule>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.crush_rule>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.crush_rule>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCrushRuleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.crush_rule(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCrushRuleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.crush_rule>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.crush_rule>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.crush_rule>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.crush_rule>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.crush_rule>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCrushRuleNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiDaemonQueryKey(options?: Parameters<typeof client.api.daemon.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/daemon', keyArgs] as const
}

export function getApiDaemonQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.daemon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.daemon.get>>['error'], null>,
>(options?: Parameters<typeof client.api.daemon.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.daemon.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDaemonQueryKey>
  >({
    queryKey: getApiDaemonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.daemon.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiDaemon<
  TData = Extract<Awaited<ReturnType<typeof client.api.daemon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.daemon.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.daemon.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDaemonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.daemon.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiDaemonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiDaemonDaemonNameMutationKey() {
  return ['api', '/api/daemon/{daemon_name}', 'PUT'] as const
}

export function getPutApiDaemonDaemonNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.daemon>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.daemon>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.daemon>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.daemon>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.daemon>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDaemonDaemonNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.daemon(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiDaemonDaemonName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.daemon>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.daemon>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.daemon>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.daemon>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.daemon>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiDaemonDaemonNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiErasureCodeProfileQueryKey() {
  return ['api', '/api/erasure_code_profile'] as const
}

export function getApiErasureCodeProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.erasure_code_profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.erasure_code_profile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.erasure_code_profile.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.erasure_code_profile.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiErasureCodeProfileQueryKey>
  >({
    queryKey: getApiErasureCodeProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.erasure_code_profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiErasureCodeProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.erasure_code_profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.erasure_code_profile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.erasure_code_profile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiErasureCodeProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.erasure_code_profile.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiErasureCodeProfileQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiErasureCodeProfileMutationKey() {
  return ['api', '/api/erasure_code_profile', 'POST'] as const
}

export function getPostApiErasureCodeProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.erasure_code_profile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.erasure_code_profile.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.erasure_code_profile.post>[0]
      options?: Parameters<typeof client.api.erasure_code_profile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiErasureCodeProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.erasure_code_profile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiErasureCodeProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.erasure_code_profile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.erasure_code_profile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.erasure_code_profile.post>[0]
          options?: Parameters<typeof client.api.erasure_code_profile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiErasureCodeProfileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiErasureCodeProfileNameQueryKey(
  params: Parameters<typeof client.api.erasure_code_profile>[0],
) {
  return ['api', '/api/erasure_code_profile/{name}', params] as const
}

export function getApiErasureCodeProfileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.erasure_code_profile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.erasure_code_profile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.erasure_code_profile>[0],
  options?: Parameters<ReturnType<typeof client.api.erasure_code_profile>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.erasure_code_profile>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiErasureCodeProfileNameQueryKey>
  >({
    queryKey: getApiErasureCodeProfileNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .erasure_code_profile(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiErasureCodeProfileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.erasure_code_profile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.erasure_code_profile>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.erasure_code_profile>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.erasure_code_profile>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiErasureCodeProfileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.erasure_code_profile>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiErasureCodeProfileNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteApiErasureCodeProfileNameMutationKey() {
  return ['api', '/api/erasure_code_profile/{name}', 'DELETE'] as const
}

export function getDeleteApiErasureCodeProfileNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.erasure_code_profile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.erasure_code_profile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.erasure_code_profile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.erasure_code_profile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.erasure_code_profile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiErasureCodeProfileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.erasure_code_profile(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiErasureCodeProfileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.erasure_code_profile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.erasure_code_profile>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.erasure_code_profile>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.erasure_code_profile>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.erasure_code_profile>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiErasureCodeProfileNameMutationOptions<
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

export function getApiFeatureTogglesQueryKey() {
  return ['api', '/api/feature_toggles'] as const
}

export function getApiFeatureTogglesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.feature_toggles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.feature_toggles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.feature_toggles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.feature_toggles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFeatureTogglesQueryKey>
  >({
    queryKey: getApiFeatureTogglesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.feature_toggles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiFeatureToggles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.feature_toggles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.feature_toggles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.feature_toggles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFeatureTogglesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.feature_toggles.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFeatureTogglesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiFeedbackQueryKey() {
  return ['api', '/api/feedback'] as const
}

export function getApiFeedbackQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.feedback.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.get>>['error'], null>,
>(options?: Parameters<typeof client.api.feedback.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.feedback.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFeedbackQueryKey>
  >({
    queryKey: getApiFeedbackQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.feedback.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiFeedback<
  TData = Extract<Awaited<ReturnType<typeof client.api.feedback.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.feedback.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiFeedbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.feedback.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFeedbackQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiFeedbackMutationKey() {
  return ['api', '/api/feedback', 'POST'] as const
}

export function getPostApiFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.feedback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.feedback.post>[0]
      options?: Parameters<typeof client.api.feedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.feedback.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.feedback.post>[0]
          options?: Parameters<typeof client.api.feedback.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiFeedbackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiFeedbackApiKeyQueryKey() {
  return ['api', '/api/feedback/api_key'] as const
}

export function getApiFeedbackApiKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.feedback.api_key.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.api_key.get>>['error'], null>,
>(options?: Parameters<typeof client.api.feedback.api_key.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.feedback.api_key.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFeedbackApiKeyQueryKey>
  >({
    queryKey: getApiFeedbackApiKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.feedback.api_key.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiFeedbackApiKey<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.feedback.api_key.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.api_key.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.feedback.api_key.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFeedbackApiKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.feedback.api_key.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFeedbackApiKeyQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiFeedbackApiKeyMutationKey() {
  return ['api', '/api/feedback/api_key', 'POST'] as const
}

export function getPostApiFeedbackApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.api_key.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.feedback.api_key.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.feedback.api_key.post>[0]
      options?: Parameters<typeof client.api.feedback.api_key.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFeedbackApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.feedback.api_key.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiFeedbackApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.api_key.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.feedback.api_key.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.feedback.api_key.post>[0]
          options?: Parameters<typeof client.api.feedback.api_key.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiFeedbackApiKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiFeedbackApiKeyMutationKey() {
  return ['api', '/api/feedback/api_key', 'DELETE'] as const
}

export function getDeleteApiFeedbackApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.api_key.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.feedback.api_key.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.feedback.api_key.delete>[0]
      options?: Parameters<typeof client.api.feedback.api_key.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiFeedbackApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.feedback.api_key.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiFeedbackApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.api_key.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.feedback.api_key.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.feedback.api_key.delete>[0]
          options?: Parameters<typeof client.api.feedback.api_key.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiFeedbackApiKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiGrafanaDashboardsMutationKey() {
  return ['api', '/api/grafana/dashboards', 'POST'] as const
}

export function getPostApiGrafanaDashboardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.grafana.dashboards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.grafana.dashboards.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.grafana.dashboards.post>[0]
      options?: Parameters<typeof client.api.grafana.dashboards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiGrafanaDashboardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.grafana.dashboards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiGrafanaDashboards<
  TError = Exclude<Awaited<ReturnType<typeof client.api.grafana.dashboards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.grafana.dashboards.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.grafana.dashboards.post>[0]
          options?: Parameters<typeof client.api.grafana.dashboards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiGrafanaDashboardsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiGrafanaUrlQueryKey() {
  return ['api', '/api/grafana/url'] as const
}

export function getApiGrafanaUrlQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.grafana.url.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.grafana.url.get>>['error'], null>,
>(options?: Parameters<typeof client.api.grafana.url.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.grafana.url.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiGrafanaUrlQueryKey>
  >({
    queryKey: getApiGrafanaUrlQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.grafana.url.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiGrafanaUrl<
  TData = Extract<Awaited<ReturnType<typeof client.api.grafana.url.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.grafana.url.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.grafana.url.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiGrafanaUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.grafana.url.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiGrafanaUrlQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiGrafanaValidationParamsQueryKey(
  params: Parameters<typeof client.api.grafana.validation>[0],
) {
  return ['api', '/api/grafana/validation/{params}', params] as const
}

export function getApiGrafanaValidationParamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.grafana.validation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.grafana.validation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.grafana.validation>[0],
  options?: Parameters<ReturnType<typeof client.api.grafana.validation>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.grafana.validation>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGrafanaValidationParamsQueryKey>
  >({
    queryKey: getApiGrafanaValidationParamsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.grafana
        .validation(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiGrafanaValidationParams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.grafana.validation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.grafana.validation>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.grafana.validation>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.grafana.validation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGrafanaValidationParamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.grafana.validation>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiGrafanaValidationParamsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiHardwareCompressionQueryKey() {
  return ['api', '/api/hardware/compression'] as const
}

export function getApiHardwareCompressionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.hardware.compression.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.hardware.compression.get>>['error'], null>,
>(options?: Parameters<typeof client.api.hardware.compression.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.hardware.compression.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHardwareCompressionQueryKey>
  >({
    queryKey: getApiHardwareCompressionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.hardware.compression.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHardwareCompression<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.hardware.compression.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.hardware.compression.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.hardware.compression.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHardwareCompressionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.hardware.compression.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHardwareCompressionQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiHardwareHostsQueryKey(
  options?: Parameters<typeof client.api.hardware.hosts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/hardware/hosts', keyArgs] as const
}

export function getApiHardwareHostsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.hardware.hosts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.hardware.hosts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.hardware.hosts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.hardware.hosts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHardwareHostsQueryKey>
  >({
    queryKey: getApiHardwareHostsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.hardware.hosts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHardwareHosts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.hardware.hosts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.hardware.hosts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.hardware.hosts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiHardwareHostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.hardware.hosts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHardwareHostsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiHardwareHostsHostnameQueryKey(
  params: Parameters<typeof client.api.hardware.hosts>[0],
) {
  return ['api', '/api/hardware/hosts/{hostname}', params] as const
}

export function getApiHardwareHostsHostnameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.hardware.hosts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.hardware.hosts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.hardware.hosts>[0],
  options?: Parameters<ReturnType<typeof client.api.hardware.hosts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.hardware.hosts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHardwareHostsHostnameQueryKey>
  >({
    queryKey: getApiHardwareHostsHostnameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.hardware
        .hosts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHardwareHostsHostname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.hardware.hosts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.hardware.hosts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.hardware.hosts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.hardware.hosts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHardwareHostsHostnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.hardware.hosts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiHardwareHostsHostnameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiHardwareSummaryQueryKey(
  options?: Parameters<typeof client.api.hardware.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/hardware/summary', keyArgs] as const
}

export function getApiHardwareSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.hardware.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.hardware.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.api.hardware.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.hardware.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHardwareSummaryQueryKey>
  >({
    queryKey: getApiHardwareSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.hardware.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHardwareSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.hardware.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.hardware.summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.hardware.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHardwareSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.hardware.summary.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHardwareSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiHealthFullQueryKey() {
  return ['api', '/api/health/full'] as const
}

export function getApiHealthFullQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.health.full.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.health.full.get>>['error'], null>,
>(options?: Parameters<typeof client.api.health.full.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.health.full.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHealthFullQueryKey>
  >({
    queryKey: getApiHealthFullQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.health.full.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHealthFull<
  TData = Extract<Awaited<ReturnType<typeof client.api.health.full.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.health.full.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.health.full.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiHealthFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.health.full.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHealthFullQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiHealthGetClusterCapacityQueryKey() {
  return ['api', '/api/health/get_cluster_capacity'] as const
}

export function getApiHealthGetClusterCapacityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.health.get_cluster_capacity.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHealthGetClusterCapacityQueryKey>
  >({
    queryKey: getApiHealthGetClusterCapacityQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.health.get_cluster_capacity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHealthGetClusterCapacity<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHealthGetClusterCapacityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.health.get_cluster_capacity.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHealthGetClusterCapacityQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiHealthGetClusterFsidQueryKey() {
  return ['api', '/api/health/get_cluster_fsid'] as const
}

export function getApiHealthGetClusterFsidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.health.get_cluster_fsid.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHealthGetClusterFsidQueryKey>
  >({
    queryKey: getApiHealthGetClusterFsidQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.health.get_cluster_fsid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHealthGetClusterFsid<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHealthGetClusterFsidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.health.get_cluster_fsid.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHealthGetClusterFsidQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiHealthGetTelemetryStatusQueryKey() {
  return ['api', '/api/health/get_telemetry_status'] as const
}

export function getApiHealthGetTelemetryStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health.get_telemetry_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.health.get_telemetry_status.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.health.get_telemetry_status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.health.get_telemetry_status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHealthGetTelemetryStatusQueryKey>
  >({
    queryKey: getApiHealthGetTelemetryStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.health.get_telemetry_status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHealthGetTelemetryStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health.get_telemetry_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.health.get_telemetry_status.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.health.get_telemetry_status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHealthGetTelemetryStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.health.get_telemetry_status.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHealthGetTelemetryStatusQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiHealthMinimalQueryKey() {
  return ['api', '/api/health/minimal'] as const
}

export function getApiHealthMinimalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health.minimal.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.health.minimal.get>>['error'], null>,
>(options?: Parameters<typeof client.api.health.minimal.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.health.minimal.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHealthMinimalQueryKey>
  >({
    queryKey: getApiHealthMinimalQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.health.minimal.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHealthMinimal<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health.minimal.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.health.minimal.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.health.minimal.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiHealthMinimalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.health.minimal.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHealthMinimalQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiHealthSnapshotQueryKey() {
  return ['api', '/api/health/snapshot'] as const
}

export function getApiHealthSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health.snapshot.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.health.snapshot.get>>['error'], null>,
>(options?: Parameters<typeof client.api.health.snapshot.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.health.snapshot.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHealthSnapshotQueryKey>
  >({
    queryKey: getApiHealthSnapshotQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.health.snapshot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHealthSnapshot<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health.snapshot.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.health.snapshot.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.health.snapshot.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHealthSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.health.snapshot.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHealthSnapshotQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiHostQueryKey(options?: Parameters<typeof client.api.host.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/host', keyArgs] as const
}

export function getApiHostQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.host.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.host.get>>['error'], null>,
>(options?: Parameters<typeof client.api.host.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.host.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHostQueryKey>
  >({
    queryKey: getApiHostQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.host.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHost<
  TData = Extract<Awaited<ReturnType<typeof client.api.host.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.host.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.host.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiHostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.host.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHostQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiHostMutationKey() {
  return ['api', '/api/host', 'POST'] as const
}

export function getPostApiHostMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.host.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.host.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.host.post>[0]
      options?: Parameters<typeof client.api.host.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiHostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.host.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiHost<
  TError = Exclude<Awaited<ReturnType<typeof client.api.host.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.host.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.host.post>[0]
          options?: Parameters<typeof client.api.host.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiHostMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiHostHostnameQueryKey(params: Parameters<typeof client.api.host>[0]) {
  return ['api', '/api/host/{hostname}', params] as const
}

export function getApiHostHostnameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.host>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.host>[0],
  options?: Parameters<ReturnType<typeof client.api.host>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.host>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHostHostnameQueryKey>
  >({
    queryKey: getApiHostHostnameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .host(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHostHostname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.host>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.host>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.host>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHostHostnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.host>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHostHostnameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutApiHostHostnameMutationKey() {
  return ['api', '/api/host/{hostname}', 'PUT'] as const
}

export function getPutApiHostHostnameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.host>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.host>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.host>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.host>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.host>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiHostHostnameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.host(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiHostHostname<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.host>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.host>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.host>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.host>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.host>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiHostHostnameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiHostHostnameMutationKey() {
  return ['api', '/api/host/{hostname}', 'DELETE'] as const
}

export function getDeleteApiHostHostnameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.host>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.host>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.host>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.host>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiHostHostnameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.host(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiHostHostname<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.host>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.host>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.host>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.host>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiHostHostnameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiHostHostnameDaemonsQueryKey(params: Parameters<typeof client.api.host>[0]) {
  return ['api', '/api/host/{hostname}/daemons', params] as const
}

export function getApiHostHostnameDaemonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['daemons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['daemons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.host>[0],
  options?: Parameters<ReturnType<typeof client.api.host>['daemons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.host>['daemons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHostHostnameDaemonsQueryKey>
  >({
    queryKey: getApiHostHostnameDaemonsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .host(params)
        .daemons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHostHostnameDaemons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['daemons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['daemons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.host>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.host>['daemons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHostHostnameDaemonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.host>['daemons']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiHostHostnameDaemonsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiHostHostnameDevicesQueryKey(params: Parameters<typeof client.api.host>[0]) {
  return ['api', '/api/host/{hostname}/devices', params] as const
}

export function getApiHostHostnameDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.host>[0],
  options?: Parameters<ReturnType<typeof client.api.host>['devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.host>['devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHostHostnameDevicesQueryKey>
  >({
    queryKey: getApiHostHostnameDevicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .host(params)
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHostHostnameDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['devices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.host>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.host>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHostHostnameDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.host>['devices']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiHostHostnameDevicesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiHostHostnameIdentifyDeviceMutationKey() {
  return ['api', '/api/host/{hostname}/identify_device', 'POST'] as const
}

export function getPostApiHostHostnameIdentifyDeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['identify_device']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.host>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.host>['identify_device']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.host>['identify_device']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.host>['identify_device']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiHostHostnameIdentifyDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.host(params).identify_device.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiHostHostnameIdentifyDevice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['identify_device']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.host>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.host>['identify_device']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.host>['identify_device']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.host>['identify_device']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiHostHostnameIdentifyDeviceMutationOptions<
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

export function getApiHostHostnameInventoryQueryKey(
  params: Parameters<typeof client.api.host>[0],
  options?: Parameters<ReturnType<typeof client.api.host>['inventory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/host/{hostname}/inventory', params, keyArgs] as const
}

export function getApiHostHostnameInventoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['inventory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['inventory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.host>[0],
  options?: Parameters<ReturnType<typeof client.api.host>['inventory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.host>['inventory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHostHostnameInventoryQueryKey>
  >({
    queryKey: getApiHostHostnameInventoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .host(params)
        .inventory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHostHostnameInventory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['inventory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['inventory']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.host>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.host>['inventory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHostHostnameInventoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.host>['inventory']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiHostHostnameInventoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiHostHostnameSmartQueryKey(params: Parameters<typeof client.api.host>[0]) {
  return ['api', '/api/host/{hostname}/smart', params] as const
}

export function getApiHostHostnameSmartQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['smart']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['smart']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.host>[0],
  options?: Parameters<ReturnType<typeof client.api.host>['smart']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.host>['smart']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHostHostnameSmartQueryKey>
  >({
    queryKey: getApiHostHostnameSmartQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .host(params)
        .smart.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHostHostnameSmart<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['smart']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.host>['smart']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.host>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.host>['smart']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHostHostnameSmartQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.host>['smart']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiHostHostnameSmartQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiIscsiDiscoveryauthQueryKey() {
  return ['api', '/api/iscsi/discoveryauth'] as const
}

export function getApiIscsiDiscoveryauthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.get>>['error'], null>,
>(options?: Parameters<typeof client.api.iscsi.discoveryauth.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIscsiDiscoveryauthQueryKey>
  >({
    queryKey: getApiIscsiDiscoveryauthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.iscsi.discoveryauth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiIscsiDiscoveryauth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIscsiDiscoveryauthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.iscsi.discoveryauth.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiIscsiDiscoveryauthQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiIscsiDiscoveryauthMutationKey() {
  return ['api', '/api/iscsi/discoveryauth', 'PUT'] as const
}

export function getPutApiIscsiDiscoveryauthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.iscsi.discoveryauth.put>[0]
      options: Parameters<typeof client.api.iscsi.discoveryauth.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiIscsiDiscoveryauthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.iscsi.discoveryauth.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiIscsiDiscoveryauth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.iscsi.discoveryauth.put>[0]
          options: Parameters<typeof client.api.iscsi.discoveryauth.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiIscsiDiscoveryauthMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiIscsiTargetQueryKey() {
  return ['api', '/api/iscsi/target'] as const
}

export function getApiIscsiTargetQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.iscsi.target.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.iscsi.target.get>>['error'], null>,
>(options?: Parameters<typeof client.api.iscsi.target.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.iscsi.target.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiIscsiTargetQueryKey>
  >({
    queryKey: getApiIscsiTargetQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.iscsi.target.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiIscsiTarget<
  TData = Extract<Awaited<ReturnType<typeof client.api.iscsi.target.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.iscsi.target.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.iscsi.target.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiIscsiTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.iscsi.target.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiIscsiTargetQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiIscsiTargetMutationKey() {
  return ['api', '/api/iscsi/target', 'POST'] as const
}

export function getPostApiIscsiTargetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.iscsi.target.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.iscsi.target.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.iscsi.target.post>[0]
      options?: Parameters<typeof client.api.iscsi.target.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIscsiTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.iscsi.target.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiIscsiTarget<
  TError = Exclude<Awaited<ReturnType<typeof client.api.iscsi.target.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.iscsi.target.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.iscsi.target.post>[0]
          options?: Parameters<typeof client.api.iscsi.target.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiIscsiTargetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiIscsiTargetTargetIqnQueryKey(
  params: Parameters<typeof client.api.iscsi.target>[0],
) {
  return ['api', '/api/iscsi/target/{target_iqn}', params] as const
}

export function getApiIscsiTargetTargetIqnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.iscsi.target>[0],
  options?: Parameters<ReturnType<typeof client.api.iscsi.target>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIscsiTargetTargetIqnQueryKey>
  >({
    queryKey: getApiIscsiTargetTargetIqnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.iscsi
        .target(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiIscsiTargetTargetIqn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.iscsi.target>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIscsiTargetTargetIqnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.iscsi.target>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiIscsiTargetTargetIqnQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiIscsiTargetTargetIqnMutationKey() {
  return ['api', '/api/iscsi/target/{target_iqn}', 'PUT'] as const
}

export function getPutApiIscsiTargetTargetIqnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.iscsi.target>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.iscsi.target>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.iscsi.target>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiIscsiTargetTargetIqnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.iscsi.target(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiIscsiTargetTargetIqn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.iscsi.target>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.iscsi.target>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.iscsi.target>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiIscsiTargetTargetIqnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiIscsiTargetTargetIqnMutationKey() {
  return ['api', '/api/iscsi/target/{target_iqn}', 'DELETE'] as const
}

export function getDeleteApiIscsiTargetTargetIqnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.iscsi.target>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.iscsi.target>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.iscsi.target>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiIscsiTargetTargetIqnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.iscsi.target(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiIscsiTargetTargetIqn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.iscsi.target>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.iscsi.target>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.iscsi.target>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.iscsi.target>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiIscsiTargetTargetIqnMutationOptions<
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

export function getApiLogsAllQueryKey() {
  return ['api', '/api/logs/all'] as const
}

export function getApiLogsAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.logs.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.logs.all.get>>['error'], null>,
>(options?: Parameters<typeof client.api.logs.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.logs.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogsAllQueryKey>
  >({
    queryKey: getApiLogsAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logs.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogsAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.logs.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.logs.all.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.logs.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.logs.all.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLogsAllQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiLokiLabelNameValuesQueryKey(
  params: Parameters<typeof client.api.loki.label>[0],
) {
  return ['api', '/api/loki/label/{name}/values', params] as const
}

export function getApiLokiLabelNameValuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.loki.label>['values']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.loki.label>['values']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.loki.label>[0],
  options?: Parameters<ReturnType<typeof client.api.loki.label>['values']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.loki.label>['values']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLokiLabelNameValuesQueryKey>
  >({
    queryKey: getApiLokiLabelNameValuesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.loki
        .label(params)
        .values.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLokiLabelNameValues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.loki.label>['values']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.loki.label>['values']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.loki.label>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.loki.label>['values']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLokiLabelNameValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.loki.label>['values']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLokiLabelNameValuesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiLokiLabelsQueryKey() {
  return ['api', '/api/loki/labels'] as const
}

export function getApiLokiLabelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.loki.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.loki.labels.get>>['error'], null>,
>(options?: Parameters<typeof client.api.loki.labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.loki.labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLokiLabelsQueryKey>
  >({
    queryKey: getApiLokiLabelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.loki.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLokiLabels<
  TData = Extract<Awaited<ReturnType<typeof client.api.loki.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.loki.labels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.loki.labels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLokiLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.loki.labels.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLokiLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiLokiQueryQueryKey() {
  return ['api', '/api/loki/query'] as const
}

export function getApiLokiQueryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.loki.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.loki.query.get>>['error'], null>,
>(options?: Parameters<typeof client.api.loki.query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.loki.query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLokiQueryQueryKey>
  >({
    queryKey: getApiLokiQueryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.loki.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLokiQuery<
  TData = Extract<Awaited<ReturnType<typeof client.api.loki.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.loki.query.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.loki.query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLokiQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.loki.query.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLokiQueryQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiLokiQueryRangeQueryKey() {
  return ['api', '/api/loki/query_range'] as const
}

export function getApiLokiQueryRangeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.loki.query_range.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.loki.query_range.get>>['error'], null>,
>(options?: Parameters<typeof client.api.loki.query_range.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.loki.query_range.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLokiQueryRangeQueryKey>
  >({
    queryKey: getApiLokiQueryRangeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.loki.query_range.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLokiQueryRange<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.loki.query_range.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.loki.query_range.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.loki.query_range.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLokiQueryRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.loki.query_range.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLokiQueryRangeQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiMgrModuleQueryKey() {
  return ['api', '/api/mgr/module'] as const
}

export function getApiMgrModuleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.mgr.module.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.mgr.module.get>>['error'], null>,
>(options?: Parameters<typeof client.api.mgr.module.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.mgr.module.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMgrModuleQueryKey>
  >({
    queryKey: getApiMgrModuleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.mgr.module.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMgrModule<
  TData = Extract<Awaited<ReturnType<typeof client.api.mgr.module.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.mgr.module.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.mgr.module.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMgrModuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.mgr.module.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMgrModuleQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiMgrModuleModuleNameQueryKey(
  params: Parameters<typeof client.api.mgr.module>[0],
) {
  return ['api', '/api/mgr/module/{module_name}', params] as const
}

export function getApiMgrModuleModuleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.mgr.module>[0],
  options?: Parameters<ReturnType<typeof client.api.mgr.module>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMgrModuleModuleNameQueryKey>
  >({
    queryKey: getApiMgrModuleModuleNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.mgr
        .module(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMgrModuleModuleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.mgr.module>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMgrModuleModuleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.mgr.module>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMgrModuleModuleNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiMgrModuleModuleNameMutationKey() {
  return ['api', '/api/mgr/module/{module_name}', 'PUT'] as const
}

export function getPutApiMgrModuleModuleNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.mgr.module>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.mgr.module>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.mgr.module>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiMgrModuleModuleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.mgr.module(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiMgrModuleModuleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.mgr.module>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.mgr.module>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.mgr.module>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiMgrModuleModuleNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiMgrModuleModuleNameDisableMutationKey() {
  return ['api', '/api/mgr/module/{module_name}/disable', 'POST'] as const
}

export function getPostApiMgrModuleModuleNameDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.mgr.module>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.mgr.module>['disable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.mgr.module>['disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMgrModuleModuleNameDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.mgr.module(params).disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiMgrModuleModuleNameDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.mgr.module>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['disable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.mgr.module>['disable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.mgr.module>['disable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiMgrModuleModuleNameDisableMutationOptions<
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

export function getPostApiMgrModuleModuleNameEnableMutationKey() {
  return ['api', '/api/mgr/module/{module_name}/enable', 'POST'] as const
}

export function getPostApiMgrModuleModuleNameEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.mgr.module>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.mgr.module>['enable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.mgr.module>['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMgrModuleModuleNameEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.mgr.module(params).enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiMgrModuleModuleNameEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.mgr.module>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.mgr.module>['enable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.mgr.module>['enable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiMgrModuleModuleNameEnableMutationOptions<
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

export function getApiMgrModuleModuleNameOptionsQueryKey(
  params: Parameters<typeof client.api.mgr.module>[0],
) {
  return ['api', '/api/mgr/module/{module_name}/options', params] as const
}

export function getApiMgrModuleModuleNameOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['options']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.mgr.module>[0],
  options?: Parameters<ReturnType<typeof client.api.mgr.module>['options']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMgrModuleModuleNameOptionsQueryKey>
  >({
    queryKey: getApiMgrModuleModuleNameOptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.mgr
        .module(params)
        .options.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMgrModuleModuleNameOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['options']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.mgr.module>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.mgr.module>['options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMgrModuleModuleNameOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.mgr.module>['options']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMgrModuleModuleNameOptionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiMonitorQueryKey() {
  return ['api', '/api/monitor'] as const
}

export function getApiMonitorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.monitor.get>>['error'], null>,
>(options?: Parameters<typeof client.api.monitor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMonitorQueryKey>
  >({
    queryKey: getApiMonitorQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.monitor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMonitor<
  TData = Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.monitor.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMonitorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.monitor.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMonitorQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiMotdMutationKey() {
  return ['api', '/api/motd', 'POST'] as const
}

export function getPostApiMotdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.motd.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.motd.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.motd.post>[0]
      options?: Parameters<typeof client.api.motd.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMotdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.motd.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiMotd<
  TError = Exclude<Awaited<ReturnType<typeof client.api.motd.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.motd.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.motd.post>[0]
          options?: Parameters<typeof client.api.motd.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiMotdMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiMotdClearMutationKey() {
  return ['api', '/api/motd/clear', 'DELETE'] as const
}

export function getDeleteApiMotdClearMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.motd.clear.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.motd.clear.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.motd.clear.delete>[0]
      options?: Parameters<typeof client.api.motd.clear.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMotdClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.motd.clear.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiMotdClear<
  TError = Exclude<Awaited<ReturnType<typeof client.api.motd.clear.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.motd.clear.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.motd.clear.delete>[0]
          options?: Parameters<typeof client.api.motd.clear.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiMotdClearMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiMultiClusterAuthMutationKey() {
  return ['api', '/api/multi-cluster/auth', 'POST'] as const
}

export function getPostApiMultiClusterAuthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['auth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['multi-cluster']['auth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['multi-cluster']['auth']['post']>[0]
      options?: Parameters<(typeof client.api)['multi-cluster']['auth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMultiClusterAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['multi-cluster'].auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiMultiClusterAuth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['auth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['auth']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['multi-cluster']['auth']['post']>[0]
          options?: Parameters<(typeof client.api)['multi-cluster']['auth']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiMultiClusterAuthMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiMultiClusterCheckTokenStatusQueryKey() {
  return ['api', '/api/multi-cluster/check_token_status'] as const
}

export function getApiMultiClusterCheckTokenStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['multi-cluster']['check_token_status']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMultiClusterCheckTokenStatusQueryKey>
  >({
    queryKey: getApiMultiClusterCheckTokenStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['multi-cluster'].check_token_status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMultiClusterCheckTokenStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMultiClusterCheckTokenStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['multi-cluster']['check_token_status']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMultiClusterCheckTokenStatusQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getDeleteApiMultiClusterDeleteClusterClusterNameClusterUserMutationKey() {
  return [
    'api',
    '/api/multi-cluster/delete_cluster/{cluster_name}/{cluster_user}',
    'DELETE',
  ] as const
}

export function getDeleteApiMultiClusterDeleteClusterClusterNameClusterUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api)['multi-cluster']['delete_cluster']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['multi-cluster']['delete_cluster']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['multi-cluster']['delete_cluster']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.api)['multi-cluster']['delete_cluster']>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['multi-cluster']['delete_cluster']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['multi-cluster']['delete_cluster']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMultiClusterDeleteClusterClusterNameClusterUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['multi-cluster']
        .delete_cluster(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiMultiClusterDeleteClusterClusterNameClusterUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api)['multi-cluster']['delete_cluster']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['multi-cluster']['delete_cluster']>[0],
  params2: () => Parameters<ReturnType<(typeof client.api)['multi-cluster']['delete_cluster']>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.api)['multi-cluster']['delete_cluster']>
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.api)['multi-cluster']['delete_cluster']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.api)['multi-cluster']['delete_cluster']>>['delete']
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
      getDeleteApiMultiClusterDeleteClusterClusterNameClusterUserMutationOptions<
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

export function getPutApiMultiClusterEditClusterMutationKey() {
  return ['api', '/api/multi-cluster/edit_cluster', 'PUT'] as const
}

export function getPutApiMultiClusterEditClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['edit_cluster']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['multi-cluster']['edit_cluster']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['multi-cluster']['edit_cluster']['put']>[0]
      options?: Parameters<(typeof client.api)['multi-cluster']['edit_cluster']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiMultiClusterEditClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['multi-cluster'].edit_cluster.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiMultiClusterEditCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['edit_cluster']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['edit_cluster']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['multi-cluster']['edit_cluster']['put']>[0]
          options?: Parameters<(typeof client.api)['multi-cluster']['edit_cluster']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiMultiClusterEditClusterMutationOptions<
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

export function getApiMultiClusterGetConfigQueryKey() {
  return ['api', '/api/multi-cluster/get_config'] as const
}

export function getApiMultiClusterGetConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['multi-cluster']['get_config']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMultiClusterGetConfigQueryKey>
  >({
    queryKey: getApiMultiClusterGetConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['multi-cluster'].get_config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMultiClusterGetConfig<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMultiClusterGetConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['multi-cluster']['get_config']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMultiClusterGetConfigQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiMultiClusterGetPrometheusApiUrlQueryKey() {
  return ['api', '/api/multi-cluster/get_prometheus_api_url'] as const
}

export function getApiMultiClusterGetPrometheusApiUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMultiClusterGetPrometheusApiUrlQueryKey>
  >({
    queryKey: getApiMultiClusterGetPrometheusApiUrlQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['multi-cluster'].get_prometheus_api_url.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMultiClusterGetPrometheusApiUrl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMultiClusterGetPrometheusApiUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMultiClusterGetPrometheusApiUrlQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPutApiMultiClusterReconnectClusterMutationKey() {
  return ['api', '/api/multi-cluster/reconnect_cluster', 'PUT'] as const
}

export function getPutApiMultiClusterReconnectClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['reconnect_cluster']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['multi-cluster']['reconnect_cluster']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['multi-cluster']['reconnect_cluster']['put']>[0]
      options?: Parameters<(typeof client.api)['multi-cluster']['reconnect_cluster']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiMultiClusterReconnectClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['multi-cluster'].reconnect_cluster.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiMultiClusterReconnectCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['reconnect_cluster']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['reconnect_cluster']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['multi-cluster']['reconnect_cluster']['put']>[0]
          options?: Parameters<(typeof client.api)['multi-cluster']['reconnect_cluster']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiMultiClusterReconnectClusterMutationOptions<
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

export function getApiMultiClusterSecurityConfigQueryKey() {
  return ['api', '/api/multi-cluster/security_config'] as const
}

export function getApiMultiClusterSecurityConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['multi-cluster']['security_config']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMultiClusterSecurityConfigQueryKey>
  >({
    queryKey: getApiMultiClusterSecurityConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['multi-cluster'].security_config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMultiClusterSecurityConfig<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMultiClusterSecurityConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['multi-cluster']['security_config']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMultiClusterSecurityConfigQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPutApiMultiClusterSetConfigMutationKey() {
  return ['api', '/api/multi-cluster/set_config', 'PUT'] as const
}

export function getPutApiMultiClusterSetConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['set_config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['multi-cluster']['set_config']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['multi-cluster']['set_config']['put']>[0]
      options?: Parameters<(typeof client.api)['multi-cluster']['set_config']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiMultiClusterSetConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['multi-cluster'].set_config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiMultiClusterSetConfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['multi-cluster']['set_config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['set_config']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['multi-cluster']['set_config']['put']>[0]
          options?: Parameters<(typeof client.api)['multi-cluster']['set_config']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiMultiClusterSetConfigMutationOptions<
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

export function getApiNfsGaneshaClusterQueryKey(
  options?: Parameters<(typeof client.api)['nfs-ganesha']['cluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nfs-ganesha/cluster', keyArgs] as const
}

export function getApiNfsGaneshaClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['nfs-ganesha']['cluster']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNfsGaneshaClusterQueryKey>
  >({
    queryKey: getApiNfsGaneshaClusterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['nfs-ganesha'].cluster.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNfsGaneshaCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNfsGaneshaClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['nfs-ganesha']['cluster']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNfsGaneshaClusterQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiNfsGaneshaClusterMutationKey() {
  return ['api', '/api/nfs-ganesha/cluster', 'POST'] as const
}

export function getPostApiNfsGaneshaClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['nfs-ganesha']['cluster']['post']>[0]
      options?: Parameters<(typeof client.api)['nfs-ganesha']['cluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNfsGaneshaClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['nfs-ganesha'].cluster.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiNfsGaneshaCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['nfs-ganesha']['cluster']['post']>[0]
          options?: Parameters<(typeof client.api)['nfs-ganesha']['cluster']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiNfsGaneshaClusterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiNfsGaneshaClusterClusterIdQueryKey(
  params: Parameters<(typeof client.api)['nfs-ganesha']['cluster']>[0],
) {
  return ['api', '/api/nfs-ganesha/cluster/{cluster_id}', params] as const
}

export function getApiNfsGaneshaClusterClusterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['nfs-ganesha']['cluster']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNfsGaneshaClusterClusterIdQueryKey>
  >({
    queryKey: getApiNfsGaneshaClusterClusterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['nfs-ganesha']
        .cluster(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNfsGaneshaClusterClusterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['nfs-ganesha']['cluster']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNfsGaneshaClusterClusterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiNfsGaneshaClusterClusterIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteApiNfsGaneshaClusterClusterIdMutationKey() {
  return ['api', '/api/nfs-ganesha/cluster/{cluster_id}', 'DELETE'] as const
}

export function getDeleteApiNfsGaneshaClusterClusterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['nfs-ganesha']['cluster']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNfsGaneshaClusterClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['nfs-ganesha'].cluster(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiNfsGaneshaClusterClusterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['nfs-ganesha']['cluster']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['nfs-ganesha']['cluster']>['delete']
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
    const mutationDefaults = getDeleteApiNfsGaneshaClusterClusterIdMutationOptions<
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

export function getApiNfsGaneshaExportQueryKey(
  options?: Parameters<(typeof client.api)['nfs-ganesha']['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nfs-ganesha/export', keyArgs] as const
}

export function getApiNfsGaneshaExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['nfs-ganesha']['export']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNfsGaneshaExportQueryKey>
  >({
    queryKey: getApiNfsGaneshaExportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['nfs-ganesha'].export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNfsGaneshaExport<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNfsGaneshaExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['nfs-ganesha']['export']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNfsGaneshaExportQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiNfsGaneshaExportMutationKey() {
  return ['api', '/api/nfs-ganesha/export', 'POST'] as const
}

export function getPostApiNfsGaneshaExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['nfs-ganesha']['export']['post']>[0]
      options?: Parameters<(typeof client.api)['nfs-ganesha']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNfsGaneshaExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['nfs-ganesha'].export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiNfsGaneshaExport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['nfs-ganesha']['export']['post']>[0]
          options?: Parameters<(typeof client.api)['nfs-ganesha']['export']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiNfsGaneshaExportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiNfsGaneshaExportClusterIdExportIdQueryKey(
  params: Parameters<(typeof client.api)['nfs-ganesha']['export']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>[0],
) {
  return ['api', '/api/nfs-ganesha/export/{cluster_id}/{export_id}', params, params2] as const
}

export function getApiNfsGaneshaExportClusterIdExportIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['nfs-ganesha']['export']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNfsGaneshaExportClusterIdExportIdQueryKey>
  >({
    queryKey: getApiNfsGaneshaExportClusterIdExportIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['nfs-ganesha']
        .export(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNfsGaneshaExportClusterIdExportId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['nfs-ganesha']['export']>[0],
  params2: () => Parameters<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNfsGaneshaExportClusterIdExportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiNfsGaneshaExportClusterIdExportIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutApiNfsGaneshaExportClusterIdExportIdMutationKey() {
  return ['api', '/api/nfs-ganesha/export/{cluster_id}/{export_id}', 'PUT'] as const
}

export function getPutApiNfsGaneshaExportClusterIdExportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['nfs-ganesha']['export']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNfsGaneshaExportClusterIdExportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['nfs-ganesha']
        .export(params)(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNfsGaneshaExportClusterIdExportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['nfs-ganesha']['export']>[0],
  params2: () => Parameters<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['put']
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
    const mutationDefaults = getPutApiNfsGaneshaExportClusterIdExportIdMutationOptions<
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

export function getDeleteApiNfsGaneshaExportClusterIdExportIdMutationKey() {
  return ['api', '/api/nfs-ganesha/export/{cluster_id}/{export_id}', 'DELETE'] as const
}

export function getDeleteApiNfsGaneshaExportClusterIdExportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['nfs-ganesha']['export']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNfsGaneshaExportClusterIdExportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['nfs-ganesha']
        .export(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiNfsGaneshaExportClusterIdExportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['nfs-ganesha']['export']>[0],
  params2: () => Parameters<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.api)['nfs-ganesha']['export']>>['delete']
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
    const mutationDefaults = getDeleteApiNfsGaneshaExportClusterIdExportIdMutationOptions<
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

export function getApiNvmeofGatewayQueryKey(
  options?: Parameters<typeof client.api.nvmeof.gateway.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/gateway', keyArgs] as const
}

export function getApiNvmeofGatewayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.gateway.get>>['error'], null>,
>(options?: Parameters<typeof client.api.nvmeof.gateway.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.nvmeof.gateway.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayQueryKey>
  >({
    queryKey: getApiNvmeofGatewayQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof.gateway.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofGateway<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.gateway.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.nvmeof.gateway.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofGatewayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.nvmeof.gateway.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNvmeofGatewayQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiNvmeofGatewayGroupQueryKey() {
  return ['api', '/api/nvmeof/gateway/group'] as const
}

export function getApiNvmeofGatewayGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.get>>['error'], null>,
>(options?: Parameters<typeof client.api.nvmeof.gateway.group.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayGroupQueryKey>
  >({
    queryKey: getApiNvmeofGatewayGroupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof.gateway.group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofGatewayGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofGatewayGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.nvmeof.gateway.group.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNvmeofGatewayGroupQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiNvmeofGatewayIoStatsMutationKey() {
  return ['api', '/api/nvmeof/gateway/io_stats', 'PUT'] as const
}

export function getPutApiNvmeofGatewayIoStatsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.io_stats.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.nvmeof.gateway.io_stats.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.nvmeof.gateway.io_stats.put>[0]
      options?: Parameters<typeof client.api.nvmeof.gateway.io_stats.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofGatewayIoStatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof.gateway.io_stats.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofGatewayIoStats<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.io_stats.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.nvmeof.gateway.io_stats.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.nvmeof.gateway.io_stats.put>[0]
          options?: Parameters<typeof client.api.nvmeof.gateway.io_stats.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiNvmeofGatewayIoStatsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiNvmeofGatewayListenerInfoNqnQueryKey(
  params: Parameters<typeof client.api.nvmeof.gateway.listener_info>[0],
  options?: Parameters<ReturnType<typeof client.api.nvmeof.gateway.listener_info>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/gateway/listener_info/{nqn}', params, keyArgs] as const
}

export function getApiNvmeofGatewayListenerInfoNqnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.gateway.listener_info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.gateway.listener_info>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.nvmeof.gateway.listener_info>[0],
  options?: Parameters<ReturnType<typeof client.api.nvmeof.gateway.listener_info>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.gateway.listener_info>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayListenerInfoNqnQueryKey>
  >({
    queryKey: getApiNvmeofGatewayListenerInfoNqnQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof.gateway
        .listener_info(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofGatewayListenerInfoNqn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.gateway.listener_info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.gateway.listener_info>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.nvmeof.gateway.listener_info>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.gateway.listener_info>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofGatewayListenerInfoNqnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.nvmeof.gateway.listener_info>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiNvmeofGatewayListenerInfoNqnQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiNvmeofGatewayLogLevelQueryKey(
  options?: Parameters<typeof client.api.nvmeof.gateway.log_level.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/gateway/log_level', keyArgs] as const
}

export function getApiNvmeofGatewayLogLevelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.nvmeof.gateway.log_level.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayLogLevelQueryKey>
  >({
    queryKey: getApiNvmeofGatewayLogLevelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof.gateway.log_level.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofGatewayLogLevel<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofGatewayLogLevelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.nvmeof.gateway.log_level.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNvmeofGatewayLogLevelQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiNvmeofGatewayLogLevelMutationKey() {
  return ['api', '/api/nvmeof/gateway/log_level', 'PUT'] as const
}

export function getPutApiNvmeofGatewayLogLevelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.nvmeof.gateway.log_level.put>[0]
      options?: Parameters<typeof client.api.nvmeof.gateway.log_level.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofGatewayLogLevelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof.gateway.log_level.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofGatewayLogLevel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.nvmeof.gateway.log_level.put>[0]
          options?: Parameters<typeof client.api.nvmeof.gateway.log_level.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiNvmeofGatewayLogLevelMutationOptions<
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

export function getPutApiNvmeofGatewayRefreshNetworkMutationKey() {
  return ['api', '/api/nvmeof/gateway/refresh_network', 'PUT'] as const
}

export function getPutApiNvmeofGatewayRefreshNetworkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.refresh_network.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.nvmeof.gateway.refresh_network.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.nvmeof.gateway.refresh_network.put>[0]
      options?: Parameters<typeof client.api.nvmeof.gateway.refresh_network.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofGatewayRefreshNetworkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof.gateway.refresh_network.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofGatewayRefreshNetwork<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.refresh_network.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.nvmeof.gateway.refresh_network.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.nvmeof.gateway.refresh_network.put>[0]
          options?: Parameters<typeof client.api.nvmeof.gateway.refresh_network.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiNvmeofGatewayRefreshNetworkMutationOptions<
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

export function getApiNvmeofGatewayStatsQueryKey(
  options?: Parameters<typeof client.api.nvmeof.gateway.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/gateway/stats', keyArgs] as const
}

export function getApiNvmeofGatewayStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.api.nvmeof.gateway.stats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayStatsQueryKey>
  >({
    queryKey: getApiNvmeofGatewayStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof.gateway.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofGatewayStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofGatewayStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.nvmeof.gateway.stats.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNvmeofGatewayStatsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiNvmeofGatewayThreadStatsQueryKey(
  options?: Parameters<typeof client.api.nvmeof.gateway.thread_stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/gateway/thread_stats', keyArgs] as const
}

export function getApiNvmeofGatewayThreadStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.nvmeof.gateway.thread_stats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayThreadStatsQueryKey>
  >({
    queryKey: getApiNvmeofGatewayThreadStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof.gateway.thread_stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofGatewayThreadStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofGatewayThreadStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.nvmeof.gateway.thread_stats.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNvmeofGatewayThreadStatsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiNvmeofGatewayVersionQueryKey(
  options?: Parameters<typeof client.api.nvmeof.gateway.version.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/gateway/version', keyArgs] as const
}

export function getApiNvmeofGatewayVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.nvmeof.gateway.version.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayVersionQueryKey>
  >({
    queryKey: getApiNvmeofGatewayVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof.gateway.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofGatewayVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofGatewayVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.nvmeof.gateway.version.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNvmeofGatewayVersionQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiNvmeofSpdkLogLevelQueryKey(
  options?: Parameters<typeof client.api.nvmeof.spdk.log_level.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/spdk/log_level', keyArgs] as const
}

export function getApiNvmeofSpdkLogLevelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.get>>['error'], null>,
>(options?: Parameters<typeof client.api.nvmeof.spdk.log_level.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSpdkLogLevelQueryKey>
  >({
    queryKey: getApiNvmeofSpdkLogLevelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof.spdk.log_level.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofSpdkLogLevel<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofSpdkLogLevelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.nvmeof.spdk.log_level.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNvmeofSpdkLogLevelQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiNvmeofSpdkLogLevelMutationKey() {
  return ['api', '/api/nvmeof/spdk/log_level', 'PUT'] as const
}

export function getPutApiNvmeofSpdkLogLevelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.nvmeof.spdk.log_level.put>[0]
      options?: Parameters<typeof client.api.nvmeof.spdk.log_level.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSpdkLogLevelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof.spdk.log_level.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSpdkLogLevel<
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.nvmeof.spdk.log_level.put>[0]
          options?: Parameters<typeof client.api.nvmeof.spdk.log_level.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiNvmeofSpdkLogLevelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutApiNvmeofSpdkLogLevelDisableMutationKey() {
  return ['api', '/api/nvmeof/spdk/log_level/disable', 'PUT'] as const
}

export function getPutApiNvmeofSpdkLogLevelDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.disable.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.disable.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.nvmeof.spdk.log_level.disable.put>[0]
      options?: Parameters<typeof client.api.nvmeof.spdk.log_level.disable.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSpdkLogLevelDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof.spdk.log_level.disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSpdkLogLevelDisable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.disable.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.disable.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.nvmeof.spdk.log_level.disable.put>[0]
          options?: Parameters<typeof client.api.nvmeof.spdk.log_level.disable.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiNvmeofSpdkLogLevelDisableMutationOptions<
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

export function getApiNvmeofSubsystemQueryKey(
  options?: Parameters<typeof client.api.nvmeof.subsystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/subsystem', keyArgs] as const
}

export function getApiNvmeofSubsystemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.subsystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.get>>['error'], null>,
>(options?: Parameters<typeof client.api.nvmeof.subsystem.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemQueryKey>
  >({
    queryKey: getApiNvmeofSubsystemQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof.subsystem.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofSubsystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.nvmeof.subsystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.nvmeof.subsystem.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofSubsystemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.nvmeof.subsystem.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNvmeofSubsystemQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiNvmeofSubsystemMutationKey() {
  return ['api', '/api/nvmeof/subsystem', 'POST'] as const
}

export function getPostApiNvmeofSubsystemMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.nvmeof.subsystem.post>[0]
      options?: Parameters<typeof client.api.nvmeof.subsystem.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNvmeofSubsystemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof.subsystem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiNvmeofSubsystem<
  TError = Exclude<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.nvmeof.subsystem.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.nvmeof.subsystem.post>[0]
          options?: Parameters<typeof client.api.nvmeof.subsystem.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiNvmeofSubsystemMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiNvmeofSubsystemNqnQueryKey(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/subsystem/{nqn}', params, keyArgs] as const
}

export function getApiNvmeofSubsystemNqnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnQueryKey>
  >({
    queryKey: getApiNvmeofSubsystemNqnQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofSubsystemNqn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofSubsystemNqnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiNvmeofSubsystemNqnQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteApiNvmeofSubsystemNqnMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}', 'DELETE'] as const
}

export function getDeleteApiNvmeofSubsystemNqnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.nvmeof.subsystem>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNvmeofSubsystemNqnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof.subsystem(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiNvmeofSubsystemNqn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiNvmeofSubsystemNqnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutApiNvmeofSubsystemNqnChangeKeyMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/change_key', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnChangeKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['change_key']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.nvmeof.subsystem>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['change_key']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['change_key']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['change_key']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnChangeKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .change_key.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnChangeKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['change_key']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['change_key']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['change_key']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.nvmeof.subsystem>['change_key']['put']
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnChangeKeyMutationOptions<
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

export function getApiNvmeofSubsystemNqnConnectionQueryKey(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['connection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/subsystem/{nqn}/connection', params, keyArgs] as const
}

export function getApiNvmeofSubsystemNqnConnectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['connection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['connection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['connection']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['connection']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnConnectionQueryKey>
  >({
    queryKey: getApiNvmeofSubsystemNqnConnectionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .connection.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofSubsystemNqnConnection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['connection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['connection']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['connection']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofSubsystemNqnConnectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['connection']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiNvmeofSubsystemNqnConnectionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiNvmeofSubsystemNqnHostQueryKey(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/subsystem/{nqn}/host', params, keyArgs] as const
}

export function getApiNvmeofSubsystemNqnHostQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnHostQueryKey>
  >({
    queryKey: getApiNvmeofSubsystemNqnHostQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .host.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofSubsystemNqnHost<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofSubsystemNqnHostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiNvmeofSubsystemNqnHostQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiNvmeofSubsystemNqnHostMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/host', 'POST'] as const
}

export function getPostApiNvmeofSubsystemNqnHostMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.nvmeof.subsystem>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNvmeofSubsystemNqnHostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof.subsystem(params).host.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiNvmeofSubsystemNqnHost<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiNvmeofSubsystemNqnHostMutationOptions<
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

export function getDeleteApiNvmeofSubsystemNqnHostHostNqnMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/host/{host_nqn}', 'DELETE'] as const
}

export function getDeleteApiNvmeofSubsystemNqnHostHostNqnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNvmeofSubsystemNqnHostHostNqnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .host(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiNvmeofSubsystemNqnHostHostNqn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['delete']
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
    const mutationDefaults = getDeleteApiNvmeofSubsystemNqnHostHostNqnMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyMutationKey() {
  return [
    'api',
    '/api/nvmeof/subsystem/{nqn}/host/{host_nqn}/change_controller_key',
    'PUT',
  ] as const
}

export function getPutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['host']
        >['change_controller_key']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.nvmeof.subsystem>['host']
          >['change_controller_key']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['host']
        >['change_controller_key']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['host']
        >['change_controller_key']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .host(params2)
        .change_controller_key.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['host']
        >['change_controller_key']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['host']
              >['change_controller_key']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['host']
            >['change_controller_key']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['host']
            >['change_controller_key']['put']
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
      getPutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnHostHostNqnChangeKeyMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/host/{host_nqn}/change_key', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnHostHostNqnChangeKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['change_key']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['change_key']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['change_key']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['change_key']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnHostHostNqnChangeKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .host(params2)
        .change_key.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnHostHostNqnChangeKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['change_key']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['host']
              >['change_key']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['change_key']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['change_key']['put']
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnHostHostNqnChangeKeyMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/host/{host_nqn}/del_controller_key', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['host']
        >['del_controller_key']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.nvmeof.subsystem>['host']
          >['del_controller_key']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['host']
        >['del_controller_key']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['host']
        >['del_controller_key']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .host(params2)
        .del_controller_key.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnHostHostNqnDelControllerKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['host']
        >['del_controller_key']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['host']
              >['del_controller_key']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['host']
            >['del_controller_key']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['host']
            >['del_controller_key']['put']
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnHostHostNqnDelKeyMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/host/{host_nqn}/del_key', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnHostHostNqnDelKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['del_key']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['del_key']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['del_key']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['del_key']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnHostHostNqnDelKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .host(params2)
        .del_key.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnHostHostNqnDelKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['del_key']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['host']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['del_key']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['del_key']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['host']>['del_key']['put']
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnHostHostNqnDelKeyMutationOptions<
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

export function getApiNvmeofSubsystemNqnListenerQueryKey(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/subsystem/{nqn}/listener', params, keyArgs] as const
}

export function getApiNvmeofSubsystemNqnListenerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnListenerQueryKey>
  >({
    queryKey: getApiNvmeofSubsystemNqnListenerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .listener.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofSubsystemNqnListener<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofSubsystemNqnListenerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiNvmeofSubsystemNqnListenerQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiNvmeofSubsystemNqnListenerMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/listener', 'POST'] as const
}

export function getPostApiNvmeofSubsystemNqnListenerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.nvmeof.subsystem>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNvmeofSubsystemNqnListenerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof.subsystem(params).listener.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiNvmeofSubsystemNqnListener<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['listener']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.nvmeof.subsystem>['listener']['post']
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
    const mutationDefaults = getPostApiNvmeofSubsystemNqnListenerMutationOptions<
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

export function getDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidMutationKey() {
  return [
    'api',
    '/api/nvmeof/subsystem/{nqn}/listener/{host_name}/{traddr}/{trsvcid}',
    'DELETE',
  ] as const
}

export function getDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .listener(params2)(params3)(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>>
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>>
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['listener']>>
            >['delete']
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
      getDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiNvmeofSubsystemNqnNamespaceQueryKey(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace', params, keyArgs] as const
}

export function getApiNvmeofSubsystemNqnNamespaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceQueryKey>
  >({
    queryKey: getApiNvmeofSubsystemNqnNamespaceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofSubsystemNqnNamespace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiNvmeofSubsystemNqnNamespaceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiNvmeofSubsystemNqnNamespaceMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace', 'POST'] as const
}

export function getPostApiNvmeofSubsystemNqnNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.nvmeof.subsystem>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNvmeofSubsystemNqnNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiNvmeofSubsystemNqnNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['post']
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
    const mutationDefaults = getPostApiNvmeofSubsystemNqnNamespaceMutationOptions<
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

export function getApiNvmeofSubsystemNqnNamespaceListHostsQueryKey(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<
    ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_hosts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/list_hosts', params, keyArgs] as const
}

export function getApiNvmeofSubsystemNqnNamespaceListHostsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_hosts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_hosts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<
    ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_hosts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_hosts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceListHostsQueryKey>
  >({
    queryKey: getApiNvmeofSubsystemNqnNamespaceListHostsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace.list_hosts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofSubsystemNqnNamespaceListHosts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_hosts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_hosts']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_hosts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceListHostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_hosts']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiNvmeofSubsystemNqnNamespaceListHostsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiNvmeofSubsystemNqnNamespaceListLocationsQueryKey(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<
    ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_locations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/list_locations', params, keyArgs] as const
}

export function getApiNvmeofSubsystemNqnNamespaceListLocationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_locations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_locations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: Parameters<
    ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_locations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_locations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceListLocationsQueryKey>
  >({
    queryKey: getApiNvmeofSubsystemNqnNamespaceListLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace.list_locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofSubsystemNqnNamespaceListLocations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_locations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_locations']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_locations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceListLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.nvmeof.subsystem>['namespace']['list_locations']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiNvmeofSubsystemNqnNamespaceListLocationsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiNvmeofSubsystemNqnNamespaceNsidQueryKey(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}', params, params2, keyArgs] as const
}

export function getApiNvmeofSubsystemNqnNamespaceNsidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceNsidQueryKey>
  >({
    queryKey: getApiNvmeofSubsystemNqnNamespaceNsidQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofSubsystemNqnNamespaceNsid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceNsidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiNvmeofSubsystemNqnNamespaceNsidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteApiNvmeofSubsystemNqnNamespaceNsidMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}', 'DELETE'] as const
}

export function getDeleteApiNvmeofSubsystemNqnNamespaceNsidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNvmeofSubsystemNqnNamespaceNsidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiNvmeofSubsystemNqnNamespaceNsid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['delete']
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
    const mutationDefaults = getDeleteApiNvmeofSubsystemNqnNamespaceNsidMutationOptions<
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

export function getPatchApiNvmeofSubsystemNqnNamespaceNsidMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}', 'PATCH'] as const
}

export function getPatchApiNvmeofSubsystemNqnNamespaceNsidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiNvmeofSubsystemNqnNamespaceNsidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiNvmeofSubsystemNqnNamespaceNsid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['patch']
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
    const mutationDefaults = getPatchApiNvmeofSubsystemNqnNamespaceNsidMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidAddHostMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/add_host', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidAddHostMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['add_host']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['add_host']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['add_host']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['add_host']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidAddHostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .add_host.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnNamespaceNsidAddHost<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['add_host']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
              >['add_host']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['add_host']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['add_host']['put']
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidAddHostMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupMutationKey() {
  return [
    'api',
    '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/change_load_balancing_group',
    'PUT',
  ] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['change_load_balancing_group']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
          >['change_load_balancing_group']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['change_load_balancing_group']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['change_load_balancing_group']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .change_load_balancing_group.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['change_load_balancing_group']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
              >['change_load_balancing_group']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['change_load_balancing_group']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['change_load_balancing_group']['put']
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
      getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLocationMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/change_location', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLocationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['change_location']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
          >['change_location']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['change_location']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['change_location']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .change_location.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnNamespaceNsidChangeLocation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['change_location']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
              >['change_location']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['change_location']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['change_location']['put']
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLocationMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/change_visibility', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['change_visibility']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
          >['change_visibility']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['change_visibility']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['change_visibility']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .change_visibility.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibility<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['change_visibility']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
              >['change_visibility']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['change_visibility']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['change_visibility']['put']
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
      getPutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidDelHostMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/del_host', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidDelHostMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['del_host']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['del_host']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['del_host']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['del_host']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidDelHostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .del_host.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnNamespaceNsidDelHost<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['del_host']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
              >['del_host']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['del_host']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['del_host']['put']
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidDelHostMutationOptions<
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

export function getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryKey(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['io_stats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/io_stats',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['io_stats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['io_stats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['io_stats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['io_stats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryKey>
  >({
    queryKey: getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .io_stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNvmeofSubsystemNqnNamespaceNsidIoStats<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['io_stats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['io_stats']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
              >['io_stats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['io_stats']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/refresh_size', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['refresh_size']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
          >['refresh_size']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['refresh_size']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['refresh_size']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .refresh_size.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnNamespaceNsidRefreshSize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['refresh_size']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
              >['refresh_size']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['refresh_size']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['refresh_size']['put']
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidResizeMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/resize', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidResizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['resize']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['resize']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['resize']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['resize']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidResizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .resize.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnNamespaceNsidResize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['resize']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
              >['resize']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['resize']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['resize']['put']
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidResizeMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/set_auto_resize', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['set_auto_resize']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
          >['set_auto_resize']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['set_auto_resize']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['set_auto_resize']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .set_auto_resize.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['set_auto_resize']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
              >['set_auto_resize']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['set_auto_resize']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['set_auto_resize']['put']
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetQosMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/set_qos', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetQosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['set_qos']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['set_qos']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['set_qos']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['set_qos']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidSetQosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .set_qos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnNamespaceNsidSetQos<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['set_qos']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
              >['set_qos']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['set_qos']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['set_qos']['put']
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidSetQosMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/set_rbd_trash_image', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['set_rbd_trash_image']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
          >['set_rbd_trash_image']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['set_rbd_trash_image']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['set_rbd_trash_image']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .set_rbd_trash_image.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
        >['set_rbd_trash_image']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
              >['set_rbd_trash_image']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['set_rbd_trash_image']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
            >['set_rbd_trash_image']['put']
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
      getPutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidUnpinMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/namespace/{nsid}/unpin', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidUnpinMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['unpin']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['unpin']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['unpin']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['unpin']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidUnpinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .namespace(params2)
        .unpin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnNamespaceNsidUnpin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['unpin']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  params2: () => Parameters<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.nvmeof.subsystem>['namespace']
              >['unpin']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['unpin']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.nvmeof.subsystem>['namespace']>['unpin']['put']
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidUnpinMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksMutationKey() {
  return ['api', '/api/nvmeof/subsystem/{nqn}/use_group_config_network_masks', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.nvmeof.subsystem>['use_group_config_network_masks']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.nvmeof.subsystem>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.nvmeof.subsystem>['use_group_config_network_masks']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.nvmeof.subsystem>['use_group_config_network_masks']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.nvmeof.subsystem>['use_group_config_network_masks']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.nvmeof
        .subsystem(params)
        .use_group_config_network_masks.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.nvmeof.subsystem>['use_group_config_network_masks']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.nvmeof.subsystem>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.nvmeof.subsystem
              >['use_group_config_network_masks']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.nvmeof.subsystem>['use_group_config_network_masks']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.nvmeof.subsystem>['use_group_config_network_masks']['put']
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksMutationOptions<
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

export function getApiOsdQueryKey(options?: Parameters<typeof client.api.osd.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/osd', keyArgs] as const
}

export function getApiOsdQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.osd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.get>>['error'], null>,
>(options?: Parameters<typeof client.api.osd.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.osd.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOsdQueryKey>
  >({
    queryKey: getApiOsdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.osd.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiOsd<
  TData = Extract<Awaited<ReturnType<typeof client.api.osd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.osd.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOsdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.osd.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOsdQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiOsdMutationKey() {
  return ['api', '/api/osd', 'POST'] as const
}

export function getPostApiOsdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.osd.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.osd.post>[0]
      options?: Parameters<typeof client.api.osd.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOsdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.osd.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiOsd<
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.osd.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.osd.post>[0]
          options?: Parameters<typeof client.api.osd.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOsdMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiOsdFlagsQueryKey() {
  return ['api', '/api/osd/flags'] as const
}

export function getApiOsdFlagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.osd.flags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.flags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.osd.flags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.osd.flags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOsdFlagsQueryKey>
  >({
    queryKey: getApiOsdFlagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.osd.flags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiOsdFlags<
  TData = Extract<Awaited<ReturnType<typeof client.api.osd.flags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.flags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.osd.flags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOsdFlagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.osd.flags.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOsdFlagsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiOsdFlagsMutationKey() {
  return ['api', '/api/osd/flags', 'PUT'] as const
}

export function getPutApiOsdFlagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.flags.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.osd.flags.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.osd.flags.put>[0]
      options?: Parameters<typeof client.api.osd.flags.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiOsdFlagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.osd.flags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiOsdFlags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.flags.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.osd.flags.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.osd.flags.put>[0]
          options?: Parameters<typeof client.api.osd.flags.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiOsdFlagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiOsdFlagsIndividualQueryKey() {
  return ['api', '/api/osd/flags/individual'] as const
}

export function getApiOsdFlagsIndividualQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.osd.flags.individual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.flags.individual.get>>['error'], null>,
>(options?: Parameters<typeof client.api.osd.flags.individual.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.osd.flags.individual.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOsdFlagsIndividualQueryKey>
  >({
    queryKey: getApiOsdFlagsIndividualQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.osd.flags.individual.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiOsdFlagsIndividual<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.osd.flags.individual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.flags.individual.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.osd.flags.individual.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOsdFlagsIndividualQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.osd.flags.individual.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOsdFlagsIndividualQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiOsdFlagsIndividualMutationKey() {
  return ['api', '/api/osd/flags/individual', 'PUT'] as const
}

export function getPutApiOsdFlagsIndividualMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.flags.individual.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.osd.flags.individual.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.osd.flags.individual.put>[0]
      options?: Parameters<typeof client.api.osd.flags.individual.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiOsdFlagsIndividualMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.osd.flags.individual.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiOsdFlagsIndividual<
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.flags.individual.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.osd.flags.individual.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.osd.flags.individual.put>[0]
          options?: Parameters<typeof client.api.osd.flags.individual.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiOsdFlagsIndividualMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiOsdSafeToDeleteQueryKey(
  options: Parameters<typeof client.api.osd.safe_to_delete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/osd/safe_to_delete', keyArgs] as const
}

export function getApiOsdSafeToDeleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.osd.safe_to_delete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.get>>['error'], null>,
>(options: Parameters<typeof client.api.osd.safe_to_delete.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOsdSafeToDeleteQueryKey>
  >({
    queryKey: getApiOsdSafeToDeleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.osd.safe_to_delete.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiOsdSafeToDelete<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.osd.safe_to_delete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.osd.safe_to_delete.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOsdSafeToDeleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.osd.safe_to_delete.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiOsdSafeToDeleteQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiOsdSafeToDestroyQueryKey(
  options: Parameters<typeof client.api.osd.safe_to_destroy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/osd/safe_to_destroy', keyArgs] as const
}

export function getApiOsdSafeToDestroyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.get>>['error'], null>,
>(options: Parameters<typeof client.api.osd.safe_to_destroy.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOsdSafeToDestroyQueryKey>
  >({
    queryKey: getApiOsdSafeToDestroyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.osd.safe_to_destroy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiOsdSafeToDestroy<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOsdSafeToDestroyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.osd.safe_to_destroy.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiOsdSafeToDestroyQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiOsdSettingsQueryKey() {
  return ['api', '/api/osd/settings'] as const
}

export function getApiOsdSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.osd.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.osd.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.osd.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOsdSettingsQueryKey>
  >({
    queryKey: getApiOsdSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.osd.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiOsdSettings<
  TData = Extract<Awaited<ReturnType<typeof client.api.osd.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.osd.settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.osd.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOsdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.osd.settings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOsdSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiOsdSvcIdQueryKey(params: Parameters<typeof client.api.osd>[0]) {
  return ['api', '/api/osd/{svc_id}', params] as const
}

export function getApiOsdSvcIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.osd>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.osd>[0],
  options?: Parameters<ReturnType<typeof client.api.osd>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.api.osd>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOsdSvcIdQueryKey>
  >({
    queryKey: getApiOsdSvcIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .osd(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiOsdSvcId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.osd>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.osd>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.osd>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOsdSvcIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.osd>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOsdSvcIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutApiOsdSvcIdMutationKey() {
  return ['api', '/api/osd/{svc_id}', 'PUT'] as const
}

export function getPutApiOsdSvcIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.osd>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.osd>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.api.osd>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.osd>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.osd>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiOsdSvcIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.osd(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiOsdSvcId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.osd>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.osd>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.osd>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.osd>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.osd>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiOsdSvcIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiOsdSvcIdMutationKey() {
  return ['api', '/api/osd/{svc_id}', 'DELETE'] as const
}

export function getDeleteApiOsdSvcIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.osd>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.osd>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.osd>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.osd>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.osd>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiOsdSvcIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.osd(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiOsdSvcId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.osd>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.osd>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.osd>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.osd>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.osd>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiOsdSvcIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiOsdSvcIdDestroyMutationKey() {
  return ['api', '/api/osd/{svc_id}/destroy', 'POST'] as const
}

export function getPostApiOsdSvcIdDestroyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['destroy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.osd>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.osd>['destroy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.osd>['destroy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.osd>['destroy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOsdSvcIdDestroyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.osd(params).destroy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiOsdSvcIdDestroy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['destroy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.osd>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.osd>['destroy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.osd>['destroy']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.osd>['destroy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOsdSvcIdDestroyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiOsdSvcIdDevicesQueryKey(params: Parameters<typeof client.api.osd>[0]) {
  return ['api', '/api/osd/{svc_id}/devices', params] as const
}

export function getApiOsdSvcIdDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.osd>[0],
  options?: Parameters<ReturnType<typeof client.api.osd>['devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.osd>['devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOsdSvcIdDevicesQueryKey>
  >({
    queryKey: getApiOsdSvcIdDevicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .osd(params)
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiOsdSvcIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['devices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.osd>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.osd>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOsdSvcIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.osd>['devices']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOsdSvcIdDevicesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiOsdSvcIdHistogramQueryKey(params: Parameters<typeof client.api.osd>[0]) {
  return ['api', '/api/osd/{svc_id}/histogram', params] as const
}

export function getApiOsdSvcIdHistogramQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['histogram']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['histogram']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.osd>[0],
  options?: Parameters<ReturnType<typeof client.api.osd>['histogram']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.osd>['histogram']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOsdSvcIdHistogramQueryKey>
  >({
    queryKey: getApiOsdSvcIdHistogramQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .osd(params)
        .histogram.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiOsdSvcIdHistogram<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['histogram']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['histogram']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.osd>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.osd>['histogram']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOsdSvcIdHistogramQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.osd>['histogram']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOsdSvcIdHistogramQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiOsdSvcIdMarkMutationKey() {
  return ['api', '/api/osd/{svc_id}/mark', 'PUT'] as const
}

export function getPutApiOsdSvcIdMarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['mark']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.osd>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.osd>['mark']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.osd>['mark']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.osd>['mark']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiOsdSvcIdMarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.osd(params).mark.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiOsdSvcIdMark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['mark']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.osd>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.osd>['mark']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.osd>['mark']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.osd>['mark']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiOsdSvcIdMarkMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiOsdSvcIdPurgeMutationKey() {
  return ['api', '/api/osd/{svc_id}/purge', 'POST'] as const
}

export function getPostApiOsdSvcIdPurgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.osd>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.osd>['purge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.osd>['purge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.osd>['purge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOsdSvcIdPurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.osd(params).purge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiOsdSvcIdPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.osd>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.osd>['purge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.osd>['purge']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.osd>['purge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOsdSvcIdPurgeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiOsdSvcIdReweightMutationKey() {
  return ['api', '/api/osd/{svc_id}/reweight', 'POST'] as const
}

export function getPostApiOsdSvcIdReweightMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['reweight']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.osd>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.osd>['reweight']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.osd>['reweight']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.osd>['reweight']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOsdSvcIdReweightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.osd(params).reweight.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiOsdSvcIdReweight<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['reweight']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.osd>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.osd>['reweight']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.osd>['reweight']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.osd>['reweight']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOsdSvcIdReweightMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiOsdSvcIdScrubMutationKey() {
  return ['api', '/api/osd/{svc_id}/scrub', 'POST'] as const
}

export function getPostApiOsdSvcIdScrubMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['scrub']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.osd>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.osd>['scrub']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.osd>['scrub']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.osd>['scrub']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOsdSvcIdScrubMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.osd(params).scrub.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiOsdSvcIdScrub<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['scrub']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.osd>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.osd>['scrub']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.osd>['scrub']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.osd>['scrub']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOsdSvcIdScrubMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiOsdSvcIdSmartQueryKey(params: Parameters<typeof client.api.osd>[0]) {
  return ['api', '/api/osd/{svc_id}/smart', params] as const
}

export function getApiOsdSvcIdSmartQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['smart']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['smart']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.osd>[0],
  options?: Parameters<ReturnType<typeof client.api.osd>['smart']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.osd>['smart']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOsdSvcIdSmartQueryKey>
  >({
    queryKey: getApiOsdSvcIdSmartQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .osd(params)
        .smart.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiOsdSvcIdSmart<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['smart']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.osd>['smart']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.osd>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.osd>['smart']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOsdSvcIdSmartQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.osd>['smart']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOsdSvcIdSmartQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiPerfCountersQueryKey() {
  return ['api', '/api/perf_counters'] as const
}

export function getApiPerfCountersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.perf_counters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.perf_counters.get>>['error'], null>,
>(options?: Parameters<typeof client.api.perf_counters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.perf_counters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersQueryKey>
  >({
    queryKey: getApiPerfCountersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.perf_counters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPerfCounters<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.perf_counters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.perf_counters.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.perf_counters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfCountersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.perf_counters.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPerfCountersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiPerfCountersMdsServiceIdQueryKey(
  params: Parameters<typeof client.api.perf_counters.mds>[0],
) {
  return ['api', '/api/perf_counters/mds/{service_id}', params] as const
}

export function getApiPerfCountersMdsServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.perf_counters.mds>[0],
  options?: Parameters<ReturnType<typeof client.api.perf_counters.mds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersMdsServiceIdQueryKey>
  >({
    queryKey: getApiPerfCountersMdsServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.perf_counters
        .mds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPerfCountersMdsServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mds>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.perf_counters.mds>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfCountersMdsServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.perf_counters.mds>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPerfCountersMdsServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPerfCountersMgrServiceIdQueryKey(
  params: Parameters<typeof client.api.perf_counters.mgr>[0],
) {
  return ['api', '/api/perf_counters/mgr/{service_id}', params] as const
}

export function getApiPerfCountersMgrServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mgr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mgr>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.perf_counters.mgr>[0],
  options?: Parameters<ReturnType<typeof client.api.perf_counters.mgr>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mgr>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersMgrServiceIdQueryKey>
  >({
    queryKey: getApiPerfCountersMgrServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.perf_counters
        .mgr(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPerfCountersMgrServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mgr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mgr>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.perf_counters.mgr>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mgr>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfCountersMgrServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.perf_counters.mgr>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPerfCountersMgrServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPerfCountersMonServiceIdQueryKey(
  params: Parameters<typeof client.api.perf_counters.mon>[0],
) {
  return ['api', '/api/perf_counters/mon/{service_id}', params] as const
}

export function getApiPerfCountersMonServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mon>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.perf_counters.mon>[0],
  options?: Parameters<ReturnType<typeof client.api.perf_counters.mon>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mon>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersMonServiceIdQueryKey>
  >({
    queryKey: getApiPerfCountersMonServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.perf_counters
        .mon(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPerfCountersMonServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mon>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.perf_counters.mon>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.mon>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfCountersMonServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.perf_counters.mon>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPerfCountersMonServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPerfCountersOsdServiceIdQueryKey(
  params: Parameters<typeof client.api.perf_counters.osd>[0],
) {
  return ['api', '/api/perf_counters/osd/{service_id}', params] as const
}

export function getApiPerfCountersOsdServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.osd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.osd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.perf_counters.osd>[0],
  options?: Parameters<ReturnType<typeof client.api.perf_counters.osd>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.osd>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersOsdServiceIdQueryKey>
  >({
    queryKey: getApiPerfCountersOsdServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.perf_counters
        .osd(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPerfCountersOsdServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.osd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.osd>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.perf_counters.osd>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.osd>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfCountersOsdServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.perf_counters.osd>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPerfCountersOsdServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPerfCountersRbdMirrorServiceIdQueryKey(
  params: Parameters<(typeof client.api.perf_counters)['rbd-mirror']>[0],
) {
  return ['api', '/api/perf_counters/rbd-mirror/{service_id}', params] as const
}

export function getApiPerfCountersRbdMirrorServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.perf_counters)['rbd-mirror']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.perf_counters)['rbd-mirror']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.perf_counters)['rbd-mirror']>[0],
  options?: Parameters<ReturnType<(typeof client.api.perf_counters)['rbd-mirror']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.perf_counters)['rbd-mirror']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersRbdMirrorServiceIdQueryKey>
  >({
    queryKey: getApiPerfCountersRbdMirrorServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.perf_counters['rbd-mirror'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPerfCountersRbdMirrorServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.perf_counters)['rbd-mirror']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.perf_counters)['rbd-mirror']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.perf_counters)['rbd-mirror']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.perf_counters)['rbd-mirror']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfCountersRbdMirrorServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.perf_counters)['rbd-mirror']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPerfCountersRbdMirrorServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPerfCountersRgwServiceIdQueryKey(
  params: Parameters<typeof client.api.perf_counters.rgw>[0],
) {
  return ['api', '/api/perf_counters/rgw/{service_id}', params] as const
}

export function getApiPerfCountersRgwServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.rgw>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.rgw>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.perf_counters.rgw>[0],
  options?: Parameters<ReturnType<typeof client.api.perf_counters.rgw>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.rgw>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersRgwServiceIdQueryKey>
  >({
    queryKey: getApiPerfCountersRgwServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.perf_counters
        .rgw(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPerfCountersRgwServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.rgw>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.rgw>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.perf_counters.rgw>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.perf_counters.rgw>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfCountersRgwServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.perf_counters.rgw>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPerfCountersRgwServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPerfCountersTcmuRunnerServiceIdQueryKey(
  params: Parameters<(typeof client.api.perf_counters)['tcmu-runner']>[0],
) {
  return ['api', '/api/perf_counters/tcmu-runner/{service_id}', params] as const
}

export function getApiPerfCountersTcmuRunnerServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.perf_counters)['tcmu-runner']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.perf_counters)['tcmu-runner']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.perf_counters)['tcmu-runner']>[0],
  options?: Parameters<ReturnType<(typeof client.api.perf_counters)['tcmu-runner']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.perf_counters)['tcmu-runner']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersTcmuRunnerServiceIdQueryKey>
  >({
    queryKey: getApiPerfCountersTcmuRunnerServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.perf_counters['tcmu-runner'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPerfCountersTcmuRunnerServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.perf_counters)['tcmu-runner']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.perf_counters)['tcmu-runner']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.perf_counters)['tcmu-runner']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.perf_counters)['tcmu-runner']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfCountersTcmuRunnerServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.perf_counters)['tcmu-runner']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPerfCountersTcmuRunnerServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPoolQueryKey(options?: Parameters<typeof client.api.pool.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pool', keyArgs] as const
}

export function getApiPoolQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.pool.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pool.get>>['error'], null>,
>(options?: Parameters<typeof client.api.pool.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.pool.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPoolQueryKey>
  >({
    queryKey: getApiPoolQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pool.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPool<
  TData = Extract<Awaited<ReturnType<typeof client.api.pool.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pool.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.pool.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPoolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.pool.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPoolQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiPoolMutationKey() {
  return ['api', '/api/pool', 'POST'] as const
}

export function getPostApiPoolMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pool.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pool.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pool.post>[0]
      options?: Parameters<typeof client.api.pool.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pool.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiPool<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pool.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.pool.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.pool.post>[0]
          options?: Parameters<typeof client.api.pool.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPoolMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPoolPoolNameQueryKey(
  params: Parameters<typeof client.api.pool>[0],
  options?: Parameters<ReturnType<typeof client.api.pool>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pool/{pool_name}', params, keyArgs] as const
}

export function getApiPoolPoolNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pool>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pool>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.pool>[0],
  options?: Parameters<ReturnType<typeof client.api.pool>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pool>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPoolPoolNameQueryKey>
  >({
    queryKey: getApiPoolPoolNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .pool(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPoolPoolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pool>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pool>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.pool>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pool>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPoolPoolNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pool>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPoolPoolNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutApiPoolPoolNameMutationKey() {
  return ['api', '/api/pool/{pool_name}', 'PUT'] as const
}

export function getPutApiPoolPoolNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pool>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.pool>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pool>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.pool>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.pool>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPoolPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pool(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPoolPoolName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pool>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pool>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pool>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.pool>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.pool>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPoolPoolNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiPoolPoolNameMutationKey() {
  return ['api', '/api/pool/{pool_name}', 'DELETE'] as const
}

export function getDeleteApiPoolPoolNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pool>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.pool>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pool>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.pool>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.pool>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPoolPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pool(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiPoolPoolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pool>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pool>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pool>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.pool>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.pool>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiPoolPoolNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPoolPoolNameConfigurationQueryKey(
  params: Parameters<typeof client.api.pool>[0],
) {
  return ['api', '/api/pool/{pool_name}/configuration', params] as const
}

export function getApiPoolPoolNameConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pool>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pool>['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pool>[0],
  options?: Parameters<ReturnType<typeof client.api.pool>['configuration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pool>['configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPoolPoolNameConfigurationQueryKey>
  >({
    queryKey: getApiPoolPoolNameConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .pool(params)
        .configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPoolPoolNameConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pool>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pool>['configuration']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.pool>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pool>['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPoolPoolNameConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pool>['configuration']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPoolPoolNameConfigurationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiPoolPoolNameMigrateMutationKey() {
  return ['api', '/api/pool/{pool_name}/migrate', 'POST'] as const
}

export function getPostApiPoolPoolNameMigrateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pool>['migrate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.pool>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pool>['migrate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.pool>['migrate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.pool>['migrate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPoolPoolNameMigrateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pool(params).migrate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiPoolPoolNameMigrate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pool>['migrate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pool>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pool>['migrate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.pool>['migrate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.pool>['migrate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPoolPoolNameMigrateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPrometheusQueryKey(
  options?: Parameters<typeof client.api.prometheus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/prometheus', keyArgs] as const
}

export function getApiPrometheusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.prometheus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prometheus.get>>['error'], null>,
>(options?: Parameters<typeof client.api.prometheus.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.prometheus.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPrometheusQueryKey>
  >({
    queryKey: getApiPrometheusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.prometheus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPrometheus<
  TData = Extract<Awaited<ReturnType<typeof client.api.prometheus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prometheus.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.prometheus.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPrometheusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.prometheus.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPrometheusQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiPrometheusAlertgroupQueryKey(
  options?: Parameters<typeof client.api.prometheus.alertgroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/prometheus/alertgroup', keyArgs] as const
}

export function getApiPrometheusAlertgroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prometheus.alertgroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prometheus.alertgroup.get>>['error'], null>,
>(options?: Parameters<typeof client.api.prometheus.alertgroup.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.prometheus.alertgroup.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPrometheusAlertgroupQueryKey>
  >({
    queryKey: getApiPrometheusAlertgroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.prometheus.alertgroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPrometheusAlertgroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prometheus.alertgroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prometheus.alertgroup.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.prometheus.alertgroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPrometheusAlertgroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.prometheus.alertgroup.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPrometheusAlertgroupQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiPrometheusDataQueryKey() {
  return ['api', '/api/prometheus/data'] as const
}

export function getApiPrometheusDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prometheus.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prometheus.data.get>>['error'], null>,
>(options?: Parameters<typeof client.api.prometheus.data.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.prometheus.data.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPrometheusDataQueryKey>
  >({
    queryKey: getApiPrometheusDataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.prometheus.data.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPrometheusData<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prometheus.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prometheus.data.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.prometheus.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPrometheusDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.prometheus.data.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPrometheusDataQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiPrometheusNotificationsQueryKey() {
  return ['api', '/api/prometheus/notifications'] as const
}

export function getApiPrometheusNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prometheus.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.prometheus.notifications.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.prometheus.notifications.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.prometheus.notifications.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPrometheusNotificationsQueryKey>
  >({
    queryKey: getApiPrometheusNotificationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.prometheus.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPrometheusNotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prometheus.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.prometheus.notifications.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.prometheus.notifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPrometheusNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.prometheus.notifications.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPrometheusNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiPrometheusPrometheusQueryDataQueryKey() {
  return ['api', '/api/prometheus/prometheus_query_data'] as const
}

export function getApiPrometheusPrometheusQueryDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.prometheus.prometheus_query_data.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPrometheusPrometheusQueryDataQueryKey>
  >({
    queryKey: getApiPrometheusPrometheusQueryDataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.prometheus.prometheus_query_data.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPrometheusPrometheusQueryData<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPrometheusPrometheusQueryDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.prometheus.prometheus_query_data.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPrometheusPrometheusQueryDataQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPutApiPrometheusRemoveRemoteWriteMutationKey() {
  return ['api', '/api/prometheus/remove_remote_write', 'PUT'] as const
}

export function getPutApiPrometheusRemoveRemoteWriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.prometheus.remove_remote_write.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.prometheus.remove_remote_write.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.prometheus.remove_remote_write.put>[0]
      options?: Parameters<typeof client.api.prometheus.remove_remote_write.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPrometheusRemoveRemoteWriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.prometheus.remove_remote_write.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPrometheusRemoveRemoteWrite<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.prometheus.remove_remote_write.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.prometheus.remove_remote_write.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.prometheus.remove_remote_write.put>[0]
          options?: Parameters<typeof client.api.prometheus.remove_remote_write.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPrometheusRemoveRemoteWriteMutationOptions<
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

export function getApiPrometheusRulesQueryKey() {
  return ['api', '/api/prometheus/rules'] as const
}

export function getApiPrometheusRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prometheus.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prometheus.rules.get>>['error'], null>,
>(options?: Parameters<typeof client.api.prometheus.rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.prometheus.rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPrometheusRulesQueryKey>
  >({
    queryKey: getApiPrometheusRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.prometheus.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPrometheusRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prometheus.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prometheus.rules.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.prometheus.rules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPrometheusRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.prometheus.rules.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPrometheusRulesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiPrometheusSetRemoteWriteMutationKey() {
  return ['api', '/api/prometheus/set_remote_write', 'PUT'] as const
}

export function getPutApiPrometheusSetRemoteWriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.prometheus.set_remote_write.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.prometheus.set_remote_write.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.prometheus.set_remote_write.put>[0]
      options?: Parameters<typeof client.api.prometheus.set_remote_write.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPrometheusSetRemoteWriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.prometheus.set_remote_write.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPrometheusSetRemoteWrite<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.prometheus.set_remote_write.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.prometheus.set_remote_write.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.prometheus.set_remote_write.put>[0]
          options?: Parameters<typeof client.api.prometheus.set_remote_write.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPrometheusSetRemoteWriteMutationOptions<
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

export function getPostApiPrometheusSilenceMutationKey() {
  return ['api', '/api/prometheus/silence', 'POST'] as const
}

export function getPostApiPrometheusSilenceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.prometheus.silence.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.prometheus.silence.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.prometheus.silence.post>[0]
      options?: Parameters<typeof client.api.prometheus.silence.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPrometheusSilenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.prometheus.silence.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiPrometheusSilence<
  TError = Exclude<Awaited<ReturnType<typeof client.api.prometheus.silence.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.prometheus.silence.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.prometheus.silence.post>[0]
          options?: Parameters<typeof client.api.prometheus.silence.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPrometheusSilenceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiPrometheusSilenceSIdMutationKey() {
  return ['api', '/api/prometheus/silence/{s_id}', 'DELETE'] as const
}

export function getDeleteApiPrometheusSilenceSIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.prometheus.silence>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.prometheus.silence>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.prometheus.silence>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.prometheus.silence>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.prometheus.silence>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPrometheusSilenceSIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.prometheus.silence(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiPrometheusSilenceSId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.prometheus.silence>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.prometheus.silence>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.prometheus.silence>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.prometheus.silence>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.prometheus.silence>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiPrometheusSilenceSIdMutationOptions<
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

export function getApiPrometheusSilencesQueryKey() {
  return ['api', '/api/prometheus/silences'] as const
}

export function getApiPrometheusSilencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prometheus.silences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prometheus.silences.get>>['error'], null>,
>(options?: Parameters<typeof client.api.prometheus.silences.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.prometheus.silences.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPrometheusSilencesQueryKey>
  >({
    queryKey: getApiPrometheusSilencesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.prometheus.silences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPrometheusSilences<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prometheus.silences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prometheus.silences.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.prometheus.silences.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPrometheusSilencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.prometheus.silences.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPrometheusSilencesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiRgwAccountsQueryKey(
  options?: Parameters<typeof client.api.rgw.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/accounts', keyArgs] as const
}

export function getApiRgwAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rgw.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsQueryKey>
  >({
    queryKey: getApiRgwAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.accounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.accounts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiRgwAccountsMutationKey() {
  return ['api', '/api/rgw/accounts', 'POST'] as const
}

export function getPostApiRgwAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.rgw.accounts.post>[0]
      options?: Parameters<typeof client.api.rgw.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.rgw.accounts.post>[0]
          options?: Parameters<typeof client.api.rgw.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwAccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwAccountsExistsQueryKey(
  options: Parameters<typeof client.api.rgw.accounts.exists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/accounts/exists', keyArgs] as const
}

export function getApiRgwAccountsExistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.accounts.exists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.get>>['error'], null>,
>(options: Parameters<typeof client.api.rgw.accounts.exists.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.accounts.exists.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsExistsQueryKey>
  >({
    queryKey: getApiRgwAccountsExistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.accounts.exists.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwAccountsExists<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.accounts.exists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.accounts.exists.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwAccountsExistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rgw.accounts.exists.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiRgwAccountsExistsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiRgwAccountsAccountIdQueryKey(
  params: Parameters<typeof client.api.rgw.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/accounts/{account_id}', params, keyArgs] as const
}

export function getApiRgwAccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsAccountIdQueryKey>
  >({
    queryKey: getApiRgwAccountsAccountIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwAccountsAccountIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiRgwAccountsAccountIdMutationKey() {
  return ['api', '/api/rgw/accounts/{account_id}', 'PUT'] as const
}

export function getPutApiRgwAccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.accounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.accounts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwAccountsAccountIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiRgwAccountsAccountIdMutationKey() {
  return ['api', '/api/rgw/accounts/{account_id}', 'DELETE'] as const
}

export function getDeleteApiRgwAccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rgw.accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.rgw.accounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiRgwAccountsAccountIdMutationOptions<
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

export function getPutApiRgwAccountsAccountIdQuotaMutationKey() {
  return ['api', '/api/rgw/accounts/{account_id}/quota', 'PUT'] as const
}

export function getPutApiRgwAccountsAccountIdQuotaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['quota']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['quota']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.accounts>['quota']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['quota']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwAccountsAccountIdQuotaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.accounts(params).quota.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwAccountsAccountIdQuota<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['quota']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['quota']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.accounts>['quota']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['quota']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwAccountsAccountIdQuotaMutationOptions<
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

export function getPutApiRgwAccountsAccountIdQuotaStatusMutationKey() {
  return ['api', '/api/rgw/accounts/{account_id}/quota/status', 'PUT'] as const
}

export function getPutApiRgwAccountsAccountIdQuotaStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rgw.accounts>['quota']['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['quota']['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.accounts>['quota']['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['quota']['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwAccountsAccountIdQuotaStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.accounts(params).quota.status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwAccountsAccountIdQuotaStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rgw.accounts>['quota']['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['quota']['status']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.accounts>['quota']['status']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.rgw.accounts>['quota']['status']['put']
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
    const mutationDefaults = getPutApiRgwAccountsAccountIdQuotaStatusMutationOptions<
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

export function getApiRgwAccountsAccountIdRolesQueryKey(
  params: Parameters<typeof client.api.rgw.accounts>[0],
) {
  return ['api', '/api/rgw/accounts/{account_id}/roles', params] as const
}

export function getApiRgwAccountsAccountIdRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsAccountIdRolesQueryKey>
  >({
    queryKey: getApiRgwAccountsAccountIdRolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .accounts(params)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwAccountsAccountIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwAccountsAccountIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwAccountsAccountIdRolesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiRgwAccountsAccountIdRolesMutationKey() {
  return ['api', '/api/rgw/accounts/{account_id}/roles', 'PUT'] as const
}

export function getPutApiRgwAccountsAccountIdRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwAccountsAccountIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.accounts(params).roles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwAccountsAccountIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwAccountsAccountIdRolesMutationOptions<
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

export function getPostApiRgwAccountsAccountIdRolesMutationKey() {
  return ['api', '/api/rgw/accounts/{account_id}/roles', 'POST'] as const
}

export function getPostApiRgwAccountsAccountIdRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwAccountsAccountIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.accounts(params).roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwAccountsAccountIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwAccountsAccountIdRolesMutationOptions<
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

export function getApiRgwAccountsAccountIdRolesRoleNameQueryKey(
  params: Parameters<typeof client.api.rgw.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
) {
  return ['api', '/api/rgw/accounts/{account_id}/roles/{role_name}', params, params2] as const
}

export function getApiRgwAccountsAccountIdRolesRoleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNameQueryKey>
  >({
    queryKey: getApiRgwAccountsAccountIdRolesRoleNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .accounts(params)
        .roles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwAccountsAccountIdRolesRoleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwAccountsAccountIdRolesRoleNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteApiRgwAccountsAccountIdRolesRoleNameMutationKey() {
  return ['api', '/api/rgw/accounts/{account_id}/roles/{role_name}', 'DELETE'] as const
}

export function getDeleteApiRgwAccountsAccountIdRolesRoleNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.rgw.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwAccountsAccountIdRolesRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw
        .accounts(params)
        .roles(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwAccountsAccountIdRolesRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['delete']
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
    const mutationDefaults = getDeleteApiRgwAccountsAccountIdRolesRoleNameMutationOptions<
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

export function getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryKey(
  params: Parameters<typeof client.api.rgw.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
) {
  return [
    'api',
    '/api/rgw/accounts/{account_id}/roles/{role_name}/policy',
    params,
    params2,
  ] as const
}

export function getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryKey>
  >({
    queryKey: getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .accounts(params)
        .roles(params2)
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwAccountsAccountIdRolesRoleNamePolicy<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiRgwAccountsAccountIdRolesRoleNamePolicyMutationKey() {
  return ['api', '/api/rgw/accounts/{account_id}/roles/{role_name}/policy', 'POST'] as const
}

export function getPostApiRgwAccountsAccountIdRolesRoleNamePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.rgw.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwAccountsAccountIdRolesRoleNamePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw
        .accounts(params)
        .roles(params2)
        .policy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwAccountsAccountIdRolesRoleNamePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']['post']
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
    const mutationDefaults = getPostApiRgwAccountsAccountIdRolesRoleNamePolicyMutationOptions<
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

export function getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryKey(
  params: Parameters<typeof client.api.rgw.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']>[0],
) {
  return [
    'api',
    '/api/rgw/accounts/{account_id}/roles/{role_name}/policy/{policy_name}',
    params,
    params2,
    params3,
  ] as const
}

export function getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryKey>
  >({
    queryKey: getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .accounts(params)
        .roles(params2)
        .policy(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameMutationKey() {
  return [
    'api',
    '/api/rgw/accounts/{account_id}/roles/{role_name}/policy/{policy_name}',
    'DELETE',
  ] as const
}

export function getDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.rgw.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw
        .accounts(params)
        .roles(params2)
        .policy(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.rgw.accounts>['roles']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.rgw.accounts>['roles']>['policy']
            >['delete']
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
      getDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwBucketQueryKey(options?: Parameters<typeof client.api.rgw.bucket.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/bucket', keyArgs] as const
}

export function getApiRgwBucketQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.bucket.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.bucket.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rgw.bucket.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.bucket.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketQueryKey>
  >({
    queryKey: getApiRgwBucketQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.bucket.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwBucket<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.bucket.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.bucket.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.bucket.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwBucketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.bucket.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwBucketQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiRgwBucketMutationKey() {
  return ['api', '/api/rgw/bucket', 'POST'] as const
}

export function getPostApiRgwBucketMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.bucket.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.bucket.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.rgw.bucket.post>[0]
      options?: Parameters<typeof client.api.rgw.bucket.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.bucket.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwBucket<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.bucket.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.bucket.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.rgw.bucket.post>[0]
          options?: Parameters<typeof client.api.rgw.bucket.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwBucketMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiRgwBucketDeleteEncryptionMutationKey() {
  return ['api', '/api/rgw/bucket/deleteEncryption', 'DELETE'] as const
}

export function getDeleteApiRgwBucketDeleteEncryptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.deleteEncryption.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.bucket.deleteEncryption.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.rgw.bucket.deleteEncryption.delete>[0]
      options: Parameters<typeof client.api.rgw.bucket.deleteEncryption.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwBucketDeleteEncryptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.bucket.deleteEncryption.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwBucketDeleteEncryption<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.deleteEncryption.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.bucket.deleteEncryption.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.rgw.bucket.deleteEncryption.delete>[0]
          options: Parameters<typeof client.api.rgw.bucket.deleteEncryption.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiRgwBucketDeleteEncryptionMutationOptions<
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

export function getApiRgwBucketGetEncryptionQueryKey(
  options: Parameters<typeof client.api.rgw.bucket.getEncryption.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/bucket/getEncryption', keyArgs] as const
}

export function getApiRgwBucketGetEncryptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.rgw.bucket.getEncryption.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketGetEncryptionQueryKey>
  >({
    queryKey: getApiRgwBucketGetEncryptionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.bucket.getEncryption.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwBucketGetEncryption<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwBucketGetEncryptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rgw.bucket.getEncryption.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiRgwBucketGetEncryptionQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiRgwBucketGetEncryptionConfigQueryKey(
  options?: Parameters<typeof client.api.rgw.bucket.getEncryptionConfig.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/bucket/getEncryptionConfig', keyArgs] as const
}

export function getApiRgwBucketGetEncryptionConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.rgw.bucket.getEncryptionConfig.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketGetEncryptionConfigQueryKey>
  >({
    queryKey: getApiRgwBucketGetEncryptionConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.bucket.getEncryptionConfig.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwBucketGetEncryptionConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwBucketGetEncryptionConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.bucket.getEncryptionConfig.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwBucketGetEncryptionConfigQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getApiRgwBucketLifecycleQueryKey(
  options?: Parameters<typeof client.api.rgw.bucket.lifecycle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/bucket/lifecycle', keyArgs] as const
}

export function getApiRgwBucketLifecycleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rgw.bucket.lifecycle.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketLifecycleQueryKey>
  >({
    queryKey: getApiRgwBucketLifecycleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.bucket.lifecycle.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwBucketLifecycle<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwBucketLifecycleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.bucket.lifecycle.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwBucketLifecycleQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiRgwBucketLifecycleMutationKey() {
  return ['api', '/api/rgw/bucket/lifecycle', 'PUT'] as const
}

export function getPutApiRgwBucketLifecycleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.rgw.bucket.lifecycle.put>[0]
      options?: Parameters<typeof client.api.rgw.bucket.lifecycle.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwBucketLifecycleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.bucket.lifecycle.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwBucketLifecycle<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.rgw.bucket.lifecycle.put>[0]
          options?: Parameters<typeof client.api.rgw.bucket.lifecycle.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwBucketLifecycleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwBucketNotificationQueryKey(
  options: Parameters<typeof client.api.rgw.bucket.notification.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/bucket/notification', keyArgs] as const
}

export function getApiRgwBucketNotificationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.bucket.notification.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.notification.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.rgw.bucket.notification.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.bucket.notification.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketNotificationQueryKey>
  >({
    queryKey: getApiRgwBucketNotificationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.bucket.notification.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwBucketNotification<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.bucket.notification.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.notification.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.bucket.notification.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwBucketNotificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rgw.bucket.notification.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiRgwBucketNotificationQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiRgwBucketNotificationMutationKey() {
  return ['api', '/api/rgw/bucket/notification', 'PUT'] as const
}

export function getPutApiRgwBucketNotificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.notification.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.bucket.notification.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.rgw.bucket.notification.put>[0]
      options?: Parameters<typeof client.api.rgw.bucket.notification.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwBucketNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.bucket.notification.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwBucketNotification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.notification.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.bucket.notification.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.rgw.bucket.notification.put>[0]
          options?: Parameters<typeof client.api.rgw.bucket.notification.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwBucketNotificationMutationOptions<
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

export function getDeleteApiRgwBucketNotificationMutationKey() {
  return ['api', '/api/rgw/bucket/notification', 'DELETE'] as const
}

export function getDeleteApiRgwBucketNotificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.notification.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.bucket.notification.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.rgw.bucket.notification.delete>[0]
      options: Parameters<typeof client.api.rgw.bucket.notification.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwBucketNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.bucket.notification.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwBucketNotification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.notification.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.bucket.notification.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.rgw.bucket.notification.delete>[0]
          options: Parameters<typeof client.api.rgw.bucket.notification.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiRgwBucketNotificationMutationOptions<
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

export function getApiRgwBucketRatelimitQueryKey(
  options?: Parameters<typeof client.api.rgw.bucket.ratelimit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/bucket/ratelimit', keyArgs] as const
}

export function getApiRgwBucketRatelimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rgw.bucket.ratelimit.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketRatelimitQueryKey>
  >({
    queryKey: getApiRgwBucketRatelimitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.bucket.ratelimit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwBucketRatelimit<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwBucketRatelimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.bucket.ratelimit.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwBucketRatelimitQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiRgwBucketSetEncryptionConfigMutationKey() {
  return ['api', '/api/rgw/bucket/setEncryptionConfig', 'PUT'] as const
}

export function getPutApiRgwBucketSetEncryptionConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.setEncryptionConfig.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.bucket.setEncryptionConfig.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.rgw.bucket.setEncryptionConfig.put>[0]
      options?: Parameters<typeof client.api.rgw.bucket.setEncryptionConfig.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwBucketSetEncryptionConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.bucket.setEncryptionConfig.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwBucketSetEncryptionConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.bucket.setEncryptionConfig.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.bucket.setEncryptionConfig.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.rgw.bucket.setEncryptionConfig.put>[0]
          options?: Parameters<typeof client.api.rgw.bucket.setEncryptionConfig.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwBucketSetEncryptionConfigMutationOptions<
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

export function getApiRgwBucketBucketQueryKey(
  params: Parameters<typeof client.api.rgw.bucket>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.bucket>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/bucket/{bucket}', params, keyArgs] as const
}

export function getApiRgwBucketBucketQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.bucket>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.bucket>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketBucketQueryKey>
  >({
    queryKey: getApiRgwBucketBucketQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .bucket(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwBucketBucket<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.bucket>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwBucketBucketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rgw.bucket>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwBucketBucketQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiRgwBucketBucketMutationKey() {
  return ['api', '/api/rgw/bucket/{bucket}', 'PUT'] as const
}

export function getPutApiRgwBucketBucketMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.bucket>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.bucket>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwBucketBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.bucket(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwBucketBucket<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.bucket>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.bucket>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.bucket>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwBucketBucketMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiRgwBucketBucketMutationKey() {
  return ['api', '/api/rgw/bucket/{bucket}', 'DELETE'] as const
}

export function getDeleteApiRgwBucketBucketMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rgw.bucket>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.bucket>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwBucketBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.bucket(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwBucketBucket<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.bucket>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.rgw.bucket>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.bucket>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiRgwBucketBucketMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwBucketUidRatelimitQueryKey(
  params: Parameters<typeof client.api.rgw.bucket>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/bucket/{uid}/ratelimit', params, keyArgs] as const
}

export function getApiRgwBucketUidRatelimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.bucket>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketUidRatelimitQueryKey>
  >({
    queryKey: getApiRgwBucketUidRatelimitQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .bucket(params)
        .ratelimit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwBucketUidRatelimit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.bucket>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwBucketUidRatelimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwBucketUidRatelimitQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiRgwBucketUidRatelimitMutationKey() {
  return ['api', '/api/rgw/bucket/{uid}/ratelimit', 'PUT'] as const
}

export function getPutApiRgwBucketUidRatelimitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwBucketUidRatelimitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.bucket(params).ratelimit.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwBucketUidRatelimit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.bucket>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.bucket>['ratelimit']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwBucketUidRatelimitMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwDaemonQueryKey() {
  return ['api', '/api/rgw/daemon'] as const
}

export function getApiRgwDaemonQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.daemon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.daemon.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rgw.daemon.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.daemon.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwDaemonQueryKey>
  >({
    queryKey: getApiRgwDaemonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.daemon.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwDaemon<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.daemon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.daemon.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.daemon.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwDaemonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.daemon.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwDaemonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiRgwDaemonSetMultisiteConfigMutationKey() {
  return ['api', '/api/rgw/daemon/set_multisite_config', 'PUT'] as const
}

export function getPutApiRgwDaemonSetMultisiteConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.daemon.set_multisite_config.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.daemon.set_multisite_config.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.rgw.daemon.set_multisite_config.put>[0]
      options?: Parameters<typeof client.api.rgw.daemon.set_multisite_config.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwDaemonSetMultisiteConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.daemon.set_multisite_config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwDaemonSetMultisiteConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.daemon.set_multisite_config.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.daemon.set_multisite_config.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.rgw.daemon.set_multisite_config.put>[0]
          options?: Parameters<typeof client.api.rgw.daemon.set_multisite_config.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwDaemonSetMultisiteConfigMutationOptions<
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

export function getApiRgwDaemonSvcIdQueryKey(params: Parameters<typeof client.api.rgw.daemon>[0]) {
  return ['api', '/api/rgw/daemon/{svc_id}', params] as const
}

export function getApiRgwDaemonSvcIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.daemon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.daemon>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.daemon>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.daemon>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.daemon>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwDaemonSvcIdQueryKey>
  >({
    queryKey: getApiRgwDaemonSvcIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .daemon(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwDaemonSvcId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.daemon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.daemon>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.daemon>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.daemon>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwDaemonSvcIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rgw.daemon>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwDaemonSvcIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutApiRgwMultisiteSyncFlowMutationKey() {
  return ['api', '/api/rgw/multisite/sync-flow', 'PUT'] as const
}

export function getPutApiRgwMultisiteSyncFlowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.rgw.multisite)['sync-flow']['put']>[0]
      options?: Parameters<(typeof client.api.rgw.multisite)['sync-flow']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwMultisiteSyncFlowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.multisite['sync-flow'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwMultisiteSyncFlow<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.rgw.multisite)['sync-flow']['put']>[0]
          options?: Parameters<(typeof client.api.rgw.multisite)['sync-flow']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwMultisiteSyncFlowMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdMutationKey() {
  return ['api', '/api/rgw/multisite/sync-flow/{flow_id}/{flow_type}/{group_id}', 'DELETE'] as const
}

export function getDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']>>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.rgw.multisite)['sync-flow']>[0],
  params2: Parameters<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']>>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']>>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']>>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.multisite['sync-flow'](params)(params2)(
        params3,
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']>>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.rgw.multisite)['sync-flow']>[0],
  params2: () => Parameters<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']>>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']>>
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']>>
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']>>
            >['delete']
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
    const mutationDefaults = getDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutApiRgwMultisiteSyncPipeMutationKey() {
  return ['api', '/api/rgw/multisite/sync-pipe', 'PUT'] as const
}

export function getPutApiRgwMultisiteSyncPipeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.rgw.multisite)['sync-pipe']['put']>[0]
      options?: Parameters<(typeof client.api.rgw.multisite)['sync-pipe']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwMultisiteSyncPipeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.multisite['sync-pipe'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwMultisiteSyncPipe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.rgw.multisite)['sync-pipe']['put']>[0]
          options?: Parameters<(typeof client.api.rgw.multisite)['sync-pipe']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwMultisiteSyncPipeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiRgwMultisiteSyncPipeGroupIdPipeIdMutationKey() {
  return ['api', '/api/rgw/multisite/sync-pipe/{group_id}/{pipe_id}', 'DELETE'] as const
}

export function getDeleteApiRgwMultisiteSyncPipeGroupIdPipeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.rgw.multisite)['sync-pipe']>[0],
  params2: Parameters<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwMultisiteSyncPipeGroupIdPipeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.multisite['sync-pipe'](params)(params2).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwMultisiteSyncPipeGroupIdPipeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.rgw.multisite)['sync-pipe']>[0],
  params2: () => Parameters<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']>>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']>>['delete']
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
    const mutationDefaults = getDeleteApiRgwMultisiteSyncPipeGroupIdPipeIdMutationOptions<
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

export function getApiRgwMultisiteSyncPolicyQueryKey(
  options?: Parameters<(typeof client.api.rgw.multisite)['sync-policy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/multisite/sync-policy', keyArgs] as const
}

export function getApiRgwMultisiteSyncPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.rgw.multisite)['sync-policy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwMultisiteSyncPolicyQueryKey>
  >({
    queryKey: getApiRgwMultisiteSyncPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.multisite['sync-policy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwMultisiteSyncPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwMultisiteSyncPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.rgw.multisite)['sync-policy']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwMultisiteSyncPolicyQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiRgwMultisiteSyncPolicyGroupMutationKey() {
  return ['api', '/api/rgw/multisite/sync-policy-group', 'PUT'] as const
}

export function getPutApiRgwMultisiteSyncPolicyGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.rgw.multisite)['sync-policy-group']['put']>[0]
      options?: Parameters<(typeof client.api.rgw.multisite)['sync-policy-group']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwMultisiteSyncPolicyGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.multisite['sync-policy-group'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwMultisiteSyncPolicyGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.rgw.multisite)['sync-policy-group']['put']>[0]
          options?: Parameters<(typeof client.api.rgw.multisite)['sync-policy-group']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwMultisiteSyncPolicyGroupMutationOptions<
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

export function getPostApiRgwMultisiteSyncPolicyGroupMutationKey() {
  return ['api', '/api/rgw/multisite/sync-policy-group', 'POST'] as const
}

export function getPostApiRgwMultisiteSyncPolicyGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.rgw.multisite)['sync-policy-group']['post']>[0]
      options?: Parameters<(typeof client.api.rgw.multisite)['sync-policy-group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwMultisiteSyncPolicyGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.multisite['sync-policy-group'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwMultisiteSyncPolicyGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.rgw.multisite)['sync-policy-group']['post']>[0]
          options?: Parameters<(typeof client.api.rgw.multisite)['sync-policy-group']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwMultisiteSyncPolicyGroupMutationOptions<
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

export function getApiRgwMultisiteSyncPolicyGroupGroupIdQueryKey(
  params: Parameters<(typeof client.api.rgw.multisite)['sync-policy-group']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/multisite/sync-policy-group/{group_id}', params, keyArgs] as const
}

export function getApiRgwMultisiteSyncPolicyGroupGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.rgw.multisite)['sync-policy-group']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwMultisiteSyncPolicyGroupGroupIdQueryKey>
  >({
    queryKey: getApiRgwMultisiteSyncPolicyGroupGroupIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.multisite['sync-policy-group'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwMultisiteSyncPolicyGroupGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.rgw.multisite)['sync-policy-group']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwMultisiteSyncPolicyGroupGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwMultisiteSyncPolicyGroupGroupIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteApiRgwMultisiteSyncPolicyGroupGroupIdMutationKey() {
  return ['api', '/api/rgw/multisite/sync-policy-group/{group_id}', 'DELETE'] as const
}

export function getDeleteApiRgwMultisiteSyncPolicyGroupGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.rgw.multisite)['sync-policy-group']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwMultisiteSyncPolicyGroupGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.multisite['sync-policy-group'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwMultisiteSyncPolicyGroupGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.rgw.multisite)['sync-policy-group']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']>['delete']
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
    const mutationDefaults = getDeleteApiRgwMultisiteSyncPolicyGroupGroupIdMutationOptions<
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

export function getApiRgwMultisiteSyncStatusQueryKey(
  options?: Parameters<typeof client.api.rgw.multisite.sync_status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/multisite/sync_status', keyArgs] as const
}

export function getApiRgwMultisiteSyncStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.rgw.multisite.sync_status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwMultisiteSyncStatusQueryKey>
  >({
    queryKey: getApiRgwMultisiteSyncStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.multisite.sync_status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwMultisiteSyncStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwMultisiteSyncStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.multisite.sync_status.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwMultisiteSyncStatusQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiRgwRealmQueryKey(options?: Parameters<typeof client.api.rgw.realm.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/realm', keyArgs] as const
}

export function getApiRgwRealmQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.realm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.realm.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rgw.realm.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.realm.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwRealmQueryKey>
  >({
    queryKey: getApiRgwRealmQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.realm.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwRealm<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.realm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.realm.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.realm.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwRealmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.realm.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwRealmQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiRgwRealmMutationKey() {
  return ['api', '/api/rgw/realm', 'POST'] as const
}

export function getPostApiRgwRealmMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.realm.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.realm.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.rgw.realm.post>[0]
      options?: Parameters<typeof client.api.rgw.realm.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwRealmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.realm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwRealm<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.realm.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.realm.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.rgw.realm.post>[0]
          options?: Parameters<typeof client.api.rgw.realm.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwRealmMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwRealmGetAllRealmsInfoQueryKey() {
  return ['api', '/api/rgw/realm/get_all_realms_info'] as const
}

export function getApiRgwRealmGetAllRealmsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.rgw.realm.get_all_realms_info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwRealmGetAllRealmsInfoQueryKey>
  >({
    queryKey: getApiRgwRealmGetAllRealmsInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.realm.get_all_realms_info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwRealmGetAllRealmsInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwRealmGetAllRealmsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.realm.get_all_realms_info.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwRealmGetAllRealmsInfoQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiRgwRealmGetRealmTokensQueryKey() {
  return ['api', '/api/rgw/realm/get_realm_tokens'] as const
}

export function getApiRgwRealmGetRealmTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.rgw.realm.get_realm_tokens.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwRealmGetRealmTokensQueryKey>
  >({
    queryKey: getApiRgwRealmGetRealmTokensQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.realm.get_realm_tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwRealmGetRealmTokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwRealmGetRealmTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.realm.get_realm_tokens.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwRealmGetRealmTokensQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiRgwRealmImportRealmTokenMutationKey() {
  return ['api', '/api/rgw/realm/import_realm_token', 'POST'] as const
}

export function getPostApiRgwRealmImportRealmTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.realm.import_realm_token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.realm.import_realm_token.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.rgw.realm.import_realm_token.post>[0]
      options?: Parameters<typeof client.api.rgw.realm.import_realm_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwRealmImportRealmTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.realm.import_realm_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwRealmImportRealmToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.realm.import_realm_token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.realm.import_realm_token.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.rgw.realm.import_realm_token.post>[0]
          options?: Parameters<typeof client.api.rgw.realm.import_realm_token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwRealmImportRealmTokenMutationOptions<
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

export function getApiRgwRealmRealmNameQueryKey(
  params: Parameters<typeof client.api.rgw.realm>[0],
) {
  return ['api', '/api/rgw/realm/{realm_name}', params] as const
}

export function getApiRgwRealmRealmNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.realm>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.realm>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwRealmRealmNameQueryKey>
  >({
    queryKey: getApiRgwRealmRealmNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .realm(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwRealmRealmName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.realm>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwRealmRealmNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rgw.realm>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwRealmRealmNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiRgwRealmRealmNameMutationKey() {
  return ['api', '/api/rgw/realm/{realm_name}', 'PUT'] as const
}

export function getPutApiRgwRealmRealmNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.realm>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.realm>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.realm>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwRealmRealmNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.realm(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwRealmRealmName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.realm>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.realm>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.realm>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwRealmRealmNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiRgwRealmRealmNameMutationKey() {
  return ['api', '/api/rgw/realm/{realm_name}', 'DELETE'] as const
}

export function getDeleteApiRgwRealmRealmNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.realm>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rgw.realm>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.realm>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwRealmRealmNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.realm(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwRealmRealmName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.realm>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.realm>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.rgw.realm>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.realm>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiRgwRealmRealmNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwSiteQueryKey(options?: Parameters<typeof client.api.rgw.site.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/site', keyArgs] as const
}

export function getApiRgwSiteQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.site.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.site.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rgw.site.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.site.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwSiteQueryKey>
  >({
    queryKey: getApiRgwSiteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.site.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwSite<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.site.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.site.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.site.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwSiteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.site.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwSiteQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiRgwTopicQueryKey() {
  return ['api', '/api/rgw/topic'] as const
}

export function getApiRgwTopicQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.topic.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.topic.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rgw.topic.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.topic.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwTopicQueryKey>
  >({
    queryKey: getApiRgwTopicQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.topic.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwTopic<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.topic.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.topic.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.topic.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwTopicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.topic.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwTopicQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiRgwTopicMutationKey() {
  return ['api', '/api/rgw/topic', 'POST'] as const
}

export function getPostApiRgwTopicMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.topic.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.topic.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.rgw.topic.post>[0]
      options?: Parameters<typeof client.api.rgw.topic.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.topic.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwTopic<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.topic.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.topic.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.rgw.topic.post>[0]
          options?: Parameters<typeof client.api.rgw.topic.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwTopicMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwTopicKeyQueryKey(params: Parameters<typeof client.api.rgw.topic>[0]) {
  return ['api', '/api/rgw/topic/{key}', params] as const
}

export function getApiRgwTopicKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.topic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.topic>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.topic>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.topic>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.topic>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwTopicKeyQueryKey>
  >({
    queryKey: getApiRgwTopicKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .topic(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwTopicKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.topic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.topic>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.topic>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.topic>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwTopicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rgw.topic>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwTopicKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteApiRgwTopicKeyMutationKey() {
  return ['api', '/api/rgw/topic/{key}', 'DELETE'] as const
}

export function getDeleteApiRgwTopicKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.topic>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.topic>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.topic>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rgw.topic>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.topic>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwTopicKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.topic(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwTopicKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.topic>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.topic>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.topic>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.rgw.topic>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.topic>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiRgwTopicKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwUserQueryKey(options?: Parameters<typeof client.api.rgw.user.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/user', keyArgs] as const
}

export function getApiRgwUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.user.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rgw.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwUserQueryKey>
  >({
    queryKey: getApiRgwUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwUser<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.user.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwUserQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiRgwUserMutationKey() {
  return ['api', '/api/rgw/user', 'POST'] as const
}

export function getPostApiRgwUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.user.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.rgw.user.post>[0]
      options?: Parameters<typeof client.api.rgw.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.user.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.rgw.user.post>[0]
          options?: Parameters<typeof client.api.rgw.user.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwUserGetEmailsQueryKey(
  options?: Parameters<typeof client.api.rgw.user.get_emails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/user/get_emails', keyArgs] as const
}

export function getApiRgwUserGetEmailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.user.get_emails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rgw.user.get_emails.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.user.get_emails.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwUserGetEmailsQueryKey>
  >({
    queryKey: getApiRgwUserGetEmailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.user.get_emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwUserGetEmails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.user.get_emails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.user.get_emails.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwUserGetEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.user.get_emails.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwUserGetEmailsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiRgwUserRatelimitQueryKey(
  options?: Parameters<typeof client.api.rgw.user.ratelimit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/user/ratelimit', keyArgs] as const
}

export function getApiRgwUserRatelimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rgw.user.ratelimit.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwUserRatelimitQueryKey>
  >({
    queryKey: getApiRgwUserRatelimitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.user.ratelimit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwUserRatelimit<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwUserRatelimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.user.ratelimit.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwUserRatelimitQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiRgwUserUidQueryKey(
  params: Parameters<typeof client.api.rgw.user>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.user>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/user/{uid}', params, keyArgs] as const
}

export function getApiRgwUserUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.user>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.user>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwUserUidQueryKey>
  >({
    queryKey: getApiRgwUserUidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwUserUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.user>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwUserUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rgw.user>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwUserUidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutApiRgwUserUidMutationKey() {
  return ['api', '/api/rgw/user/{uid}', 'PUT'] as const
}

export function getPutApiRgwUserUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.user>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.user>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwUserUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.user(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwUserUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.user>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.user>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwUserUidMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiRgwUserUidMutationKey() {
  return ['api', '/api/rgw/user/{uid}', 'DELETE'] as const
}

export function getDeleteApiRgwUserUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rgw.user>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.user>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwUserUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.user(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwUserUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.rgw.user>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.user>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiRgwUserUidMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiRgwUserUidCapabilityMutationKey() {
  return ['api', '/api/rgw/user/{uid}/capability', 'POST'] as const
}

export function getPostApiRgwUserUidCapabilityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['capability']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['capability']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.user>['capability']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.user>['capability']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwUserUidCapabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.user(params).capability.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwUserUidCapability<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['capability']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['capability']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.user>['capability']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.user>['capability']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwUserUidCapabilityMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiRgwUserUidCapabilityMutationKey() {
  return ['api', '/api/rgw/user/{uid}/capability', 'DELETE'] as const
}

export function getDeleteApiRgwUserUidCapabilityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['capability']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['capability']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rgw.user>['capability']['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.rgw.user>['capability']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwUserUidCapabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.user(params).capability.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwUserUidCapability<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['capability']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['capability']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.rgw.user>['capability']['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.rgw.user>['capability']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiRgwUserUidCapabilityMutationOptions<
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

export function getPostApiRgwUserUidKeyMutationKey() {
  return ['api', '/api/rgw/user/{uid}/key', 'POST'] as const
}

export function getPostApiRgwUserUidKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['key']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.user>['key']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.user>['key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwUserUidKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.user(params).key.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwUserUidKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['key']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.user>['key']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.user>['key']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwUserUidKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiRgwUserUidKeyMutationKey() {
  return ['api', '/api/rgw/user/{uid}/key', 'DELETE'] as const
}

export function getDeleteApiRgwUserUidKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['key']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['key']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rgw.user>['key']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.user>['key']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwUserUidKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.user(params).key.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwUserUidKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['key']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['key']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.rgw.user>['key']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.user>['key']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiRgwUserUidKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwUserUidQuotaQueryKey(
  params: Parameters<typeof client.api.rgw.user>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.user>['quota']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/user/{uid}/quota', params, keyArgs] as const
}

export function getApiRgwUserUidQuotaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['quota']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.user>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.user>['quota']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['quota']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwUserUidQuotaQueryKey>
  >({
    queryKey: getApiRgwUserUidQuotaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .user(params)
        .quota.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwUserUidQuota<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['quota']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.user>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['quota']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwUserUidQuotaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rgw.user>['quota']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwUserUidQuotaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiRgwUserUidQuotaMutationKey() {
  return ['api', '/api/rgw/user/{uid}/quota', 'PUT'] as const
}

export function getPutApiRgwUserUidQuotaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['quota']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['quota']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.user>['quota']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.user>['quota']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwUserUidQuotaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.user(params).quota.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwUserUidQuota<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['quota']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['quota']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.user>['quota']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.user>['quota']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwUserUidQuotaMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwUserUidRatelimitQueryKey(
  params: Parameters<typeof client.api.rgw.user>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.user>['ratelimit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/user/{uid}/ratelimit', params, keyArgs] as const
}

export function getApiRgwUserUidRatelimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['ratelimit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['ratelimit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.user>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.user>['ratelimit']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['ratelimit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwUserUidRatelimitQueryKey>
  >({
    queryKey: getApiRgwUserUidRatelimitQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .user(params)
        .ratelimit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwUserUidRatelimit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['ratelimit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['ratelimit']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.user>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['ratelimit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwUserUidRatelimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rgw.user>['ratelimit']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwUserUidRatelimitQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiRgwUserUidRatelimitMutationKey() {
  return ['api', '/api/rgw/user/{uid}/ratelimit', 'PUT'] as const
}

export function getPutApiRgwUserUidRatelimitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['ratelimit']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['ratelimit']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.user>['ratelimit']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.user>['ratelimit']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwUserUidRatelimitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.user(params).ratelimit.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwUserUidRatelimit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['ratelimit']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['ratelimit']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.user>['ratelimit']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.user>['ratelimit']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwUserUidRatelimitMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiRgwUserUidSubuserMutationKey() {
  return ['api', '/api/rgw/user/{uid}/subuser', 'POST'] as const
}

export function getPostApiRgwUserUidSubuserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['subuser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['subuser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.user>['subuser']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.user>['subuser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwUserUidSubuserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.user(params).subuser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwUserUidSubuser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['subuser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.user>['subuser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.user>['subuser']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.user>['subuser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwUserUidSubuserMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiRgwUserUidSubuserSubuserMutationKey() {
  return ['api', '/api/rgw/user/{uid}/subuser/{subuser}', 'DELETE'] as const
}

export function getDeleteApiRgwUserUidSubuserSubuserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rgw.user>['subuser']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.rgw.user>[0],
  params2: Parameters<ReturnType<typeof client.api.rgw.user>['subuser']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.rgw.user>['subuser']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.rgw.user>['subuser']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.rgw.user>['subuser']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwUserUidSubuserSubuserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw
        .user(params)
        .subuser(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwUserUidSubuserSubuser<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rgw.user>['subuser']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.user>[0],
  params2: () => Parameters<ReturnType<typeof client.api.rgw.user>['subuser']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.rgw.user>['subuser']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.rgw.user>['subuser']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.rgw.user>['subuser']>['delete']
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
    const mutationDefaults = getDeleteApiRgwUserUidSubuserSubuserMutationOptions<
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

export function getApiRgwZoneQueryKey() {
  return ['api', '/api/rgw/zone'] as const
}

export function getApiRgwZoneQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.zone.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.zone.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rgw.zone.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.zone.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwZoneQueryKey>
  >({
    queryKey: getApiRgwZoneQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.zone.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwZone<
  TData = Extract<Awaited<ReturnType<typeof client.api.rgw.zone.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.zone.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.zone.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwZoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.zone.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwZoneQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiRgwZoneMutationKey() {
  return ['api', '/api/rgw/zone', 'POST'] as const
}

export function getPostApiRgwZoneMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.zone.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.zone.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.rgw.zone.post>[0]
      options?: Parameters<typeof client.api.rgw.zone.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwZoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.zone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwZone<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.zone.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.zone.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.rgw.zone.post>[0]
          options?: Parameters<typeof client.api.rgw.zone.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwZoneMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutApiRgwZoneCreateSystemUserMutationKey() {
  return ['api', '/api/rgw/zone/create_system_user', 'PUT'] as const
}

export function getPutApiRgwZoneCreateSystemUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.zone.create_system_user.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.zone.create_system_user.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.rgw.zone.create_system_user.put>[0]
      options?: Parameters<typeof client.api.rgw.zone.create_system_user.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwZoneCreateSystemUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.zone.create_system_user.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwZoneCreateSystemUser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.zone.create_system_user.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.zone.create_system_user.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.rgw.zone.create_system_user.put>[0]
          options?: Parameters<typeof client.api.rgw.zone.create_system_user.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwZoneCreateSystemUserMutationOptions<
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

export function getApiRgwZoneGetAllZonesInfoQueryKey() {
  return ['api', '/api/rgw/zone/get_all_zones_info'] as const
}

export function getApiRgwZoneGetAllZonesInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.rgw.zone.get_all_zones_info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwZoneGetAllZonesInfoQueryKey>
  >({
    queryKey: getApiRgwZoneGetAllZonesInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.zone.get_all_zones_info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwZoneGetAllZonesInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwZoneGetAllZonesInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.zone.get_all_zones_info.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwZoneGetAllZonesInfoQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiRgwZoneGetPoolNamesQueryKey() {
  return ['api', '/api/rgw/zone/get_pool_names'] as const
}

export function getApiRgwZoneGetPoolNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.rgw.zone.get_pool_names.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwZoneGetPoolNamesQueryKey>
  >({
    queryKey: getApiRgwZoneGetPoolNamesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.zone.get_pool_names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwZoneGetPoolNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwZoneGetPoolNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.zone.get_pool_names.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwZoneGetPoolNamesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiRgwZoneGetUserListQueryKey(
  options?: Parameters<typeof client.api.rgw.zone.get_user_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rgw/zone/get_user_list', keyArgs] as const
}

export function getApiRgwZoneGetUserListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.rgw.zone.get_user_list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwZoneGetUserListQueryKey>
  >({
    queryKey: getApiRgwZoneGetUserListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.zone.get_user_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwZoneGetUserList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwZoneGetUserListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.zone.get_user_list.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwZoneGetUserListQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiRgwZoneStorageClassMutationKey() {
  return ['api', '/api/rgw/zone/storage-class', 'PUT'] as const
}

export function getPutApiRgwZoneStorageClassMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.rgw.zone)['storage-class']['put']>[0]
      options?: Parameters<(typeof client.api.rgw.zone)['storage-class']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwZoneStorageClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.zone['storage-class'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwZoneStorageClass<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.rgw.zone)['storage-class']['put']>[0]
          options?: Parameters<(typeof client.api.rgw.zone)['storage-class']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwZoneStorageClassMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiRgwZoneStorageClassMutationKey() {
  return ['api', '/api/rgw/zone/storage-class', 'POST'] as const
}

export function getPostApiRgwZoneStorageClassMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.rgw.zone)['storage-class']['post']>[0]
      options?: Parameters<(typeof client.api.rgw.zone)['storage-class']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwZoneStorageClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.zone['storage-class'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwZoneStorageClass<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.rgw.zone)['storage-class']['post']>[0]
          options?: Parameters<(typeof client.api.rgw.zone)['storage-class']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwZoneStorageClassMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwZoneZoneNameQueryKey(params: Parameters<typeof client.api.rgw.zone>[0]) {
  return ['api', '/api/rgw/zone/{zone_name}', params] as const
}

export function getApiRgwZoneZoneNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.zone>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.zone>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwZoneZoneNameQueryKey>
  >({
    queryKey: getApiRgwZoneZoneNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .zone(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwZoneZoneName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.zone>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwZoneZoneNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rgw.zone>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwZoneZoneNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiRgwZoneZoneNameMutationKey() {
  return ['api', '/api/rgw/zone/{zone_name}', 'PUT'] as const
}

export function getPutApiRgwZoneZoneNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.zone>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.zone>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.zone>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwZoneZoneNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.zone(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwZoneZoneName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.zone>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.zone>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.zone>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwZoneZoneNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiRgwZoneZoneNameMutationKey() {
  return ['api', '/api/rgw/zone/{zone_name}', 'DELETE'] as const
}

export function getDeleteApiRgwZoneZoneNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.zone>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rgw.zone>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.rgw.zone>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwZoneZoneNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.zone(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwZoneZoneName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.zone>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.zone>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.rgw.zone>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.rgw.zone>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiRgwZoneZoneNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwZonegroupQueryKey() {
  return ['api', '/api/rgw/zonegroup'] as const
}

export function getApiRgwZonegroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.zonegroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.zonegroup.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rgw.zonegroup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.zonegroup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwZonegroupQueryKey>
  >({
    queryKey: getApiRgwZonegroupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.zonegroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwZonegroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.zonegroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.zonegroup.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.zonegroup.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwZonegroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.zonegroup.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRgwZonegroupQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiRgwZonegroupMutationKey() {
  return ['api', '/api/rgw/zonegroup', 'POST'] as const
}

export function getPostApiRgwZonegroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.zonegroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.rgw.zonegroup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.rgw.zonegroup.post>[0]
      options?: Parameters<typeof client.api.rgw.zonegroup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwZonegroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.zonegroup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwZonegroup<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rgw.zonegroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.rgw.zonegroup.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.rgw.zonegroup.post>[0]
          options?: Parameters<typeof client.api.rgw.zonegroup.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwZonegroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRgwZonegroupGetAllZonegroupsInfoQueryKey() {
  return ['api', '/api/rgw/zonegroup/get_all_zonegroups_info'] as const
}

export function getApiRgwZonegroupGetAllZonegroupsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwZonegroupGetAllZonegroupsInfoQueryKey>
  >({
    queryKey: getApiRgwZonegroupGetAllZonegroupsInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.zonegroup.get_all_zonegroups_info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwZonegroupGetAllZonegroupsInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwZonegroupGetAllZonegroupsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwZonegroupGetAllZonegroupsInfoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryKey(
  params: Parameters<typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id>[0],
) {
  return [
    'api',
    '/api/rgw/zonegroup/get_placement_target_by_placement_id/{placement_id}',
    params,
  ] as const
}

export function getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id>[0],
  options?: Parameters<
    ReturnType<typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryKey>
  >({
    queryKey: getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw.zonegroup
        .get_placement_target_by_placement_id(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutApiRgwZonegroupStorageClassMutationKey() {
  return ['api', '/api/rgw/zonegroup/storage-class', 'PUT'] as const
}

export function getPutApiRgwZonegroupStorageClassMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.rgw.zonegroup)['storage-class']['put']>[0]
      options?: Parameters<(typeof client.api.rgw.zonegroup)['storage-class']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwZonegroupStorageClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.zonegroup['storage-class'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwZonegroupStorageClass<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.rgw.zonegroup)['storage-class']['put']>[0]
          options?: Parameters<(typeof client.api.rgw.zonegroup)['storage-class']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwZonegroupStorageClassMutationOptions<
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

export function getPostApiRgwZonegroupStorageClassMutationKey() {
  return ['api', '/api/rgw/zonegroup/storage-class', 'POST'] as const
}

export function getPostApiRgwZonegroupStorageClassMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.rgw.zonegroup)['storage-class']['post']>[0]
      options?: Parameters<(typeof client.api.rgw.zonegroup)['storage-class']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwZonegroupStorageClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.zonegroup['storage-class'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRgwZonegroupStorageClass<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.rgw.zonegroup)['storage-class']['post']>[0]
          options?: Parameters<(typeof client.api.rgw.zonegroup)['storage-class']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRgwZonegroupStorageClassMutationOptions<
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

export function getDeleteApiRgwZonegroupStorageClassPlacementIdStorageClassMutationKey() {
  return [
    'api',
    '/api/rgw/zonegroup/storage-class/{placement_id}/{storage_class}',
    'DELETE',
  ] as const
}

export function getDeleteApiRgwZonegroupStorageClassPlacementIdStorageClassMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.rgw.zonegroup)['storage-class']>[0],
  params2: Parameters<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwZonegroupStorageClassPlacementIdStorageClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.zonegroup['storage-class'](params)(
        params2,
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwZonegroupStorageClassPlacementIdStorageClass<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.rgw.zonegroup)['storage-class']>[0],
  params2: () => Parameters<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']>>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']>>['delete']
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
      getDeleteApiRgwZonegroupStorageClassPlacementIdStorageClassMutationOptions<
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

export function getApiRgwZonegroupZonegroupNameQueryKey(
  params: Parameters<typeof client.api.rgw.zonegroup>[0],
) {
  return ['api', '/api/rgw/zonegroup/{zonegroup_name}', params] as const
}

export function getApiRgwZonegroupZonegroupNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rgw.zonegroup>[0],
  options?: Parameters<ReturnType<typeof client.api.rgw.zonegroup>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRgwZonegroupZonegroupNameQueryKey>
  >({
    queryKey: getApiRgwZonegroupZonegroupNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rgw
        .zonegroup(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRgwZonegroupZonegroupName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rgw.zonegroup>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRgwZonegroupZonegroupNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rgw.zonegroup>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRgwZonegroupZonegroupNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiRgwZonegroupZonegroupNameMutationKey() {
  return ['api', '/api/rgw/zonegroup/{zonegroup_name}', 'PUT'] as const
}

export function getPutApiRgwZonegroupZonegroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.zonegroup>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rgw.zonegroup>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.rgw.zonegroup>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwZonegroupZonegroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.zonegroup(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRgwZonegroupZonegroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.zonegroup>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rgw.zonegroup>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.rgw.zonegroup>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRgwZonegroupZonegroupNameMutationOptions<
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

export function getDeleteApiRgwZonegroupZonegroupNameMutationKey() {
  return ['api', '/api/rgw/zonegroup/{zonegroup_name}', 'DELETE'] as const
}

export function getDeleteApiRgwZonegroupZonegroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rgw.zonegroup>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rgw.zonegroup>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.rgw.zonegroup>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwZonegroupZonegroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rgw.zonegroup(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRgwZonegroupZonegroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rgw.zonegroup>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rgw.zonegroup>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.rgw.zonegroup>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.rgw.zonegroup>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiRgwZonegroupZonegroupNameMutationOptions<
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

export function getApiRoleQueryKey() {
  return ['api', '/api/role'] as const
}

export function getApiRoleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.role.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.role.get>>['error'], null>,
>(options?: Parameters<typeof client.api.role.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.role.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRoleQueryKey>
  >({
    queryKey: getApiRoleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.role.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRole<
  TData = Extract<Awaited<ReturnType<typeof client.api.role.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.role.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.role.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.role.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRoleQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiRoleMutationKey() {
  return ['api', '/api/role', 'POST'] as const
}

export function getPostApiRoleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.role.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.role.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.role.post>[0]
      options?: Parameters<typeof client.api.role.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.role.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRole<
  TError = Exclude<Awaited<ReturnType<typeof client.api.role.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.role.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.role.post>[0]
          options?: Parameters<typeof client.api.role.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRoleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRoleNameQueryKey(params: Parameters<typeof client.api.role>[0]) {
  return ['api', '/api/role/{name}', params] as const
}

export function getApiRoleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.role>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.role>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.role>[0],
  options?: Parameters<ReturnType<typeof client.api.role>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.role>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRoleNameQueryKey>
  >({
    queryKey: getApiRoleNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .role(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRoleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.role>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.role>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.role>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.role>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRoleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.role>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRoleNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutApiRoleNameMutationKey() {
  return ['api', '/api/role/{name}', 'PUT'] as const
}

export function getPutApiRoleNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.role>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.role>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.role>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.role>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.role>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.role(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiRoleName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.role>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.role>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.role>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.role>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.role>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRoleNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiRoleNameMutationKey() {
  return ['api', '/api/role/{name}', 'DELETE'] as const
}

export function getDeleteApiRoleNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.role>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.role>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.role>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.role>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.role>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.role(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRoleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.role>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.role>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.role>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.role>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.role>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiRoleNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiRoleNameCloneMutationKey() {
  return ['api', '/api/role/{name}/clone', 'POST'] as const
}

export function getPostApiRoleNameCloneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.role>['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.role>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.role>['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.role>['clone']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.role>['clone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRoleNameCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.role(params).clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiRoleNameClone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.role>['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.role>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.role>['clone']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.role>['clone']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.role>['clone']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRoleNameCloneMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiServiceQueryKey(options?: Parameters<typeof client.api.service.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/service', keyArgs] as const
}

export function getApiServiceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.service.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.service.get>>['error'], null>,
>(options?: Parameters<typeof client.api.service.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.service.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiServiceQueryKey>
  >({
    queryKey: getApiServiceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.service.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiService<
  TData = Extract<Awaited<ReturnType<typeof client.api.service.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.service.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.service.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiServiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.service.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiServiceQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiServiceMutationKey() {
  return ['api', '/api/service', 'POST'] as const
}

export function getPostApiServiceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.service.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.service.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.service.post>[0]
      options?: Parameters<typeof client.api.service.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.service.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiService<
  TError = Exclude<Awaited<ReturnType<typeof client.api.service.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.service.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.service.post>[0]
          options?: Parameters<typeof client.api.service.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiServiceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiServiceCertificateQueryKey(
  options?: Parameters<typeof client.api.service.certificate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/service/certificate', keyArgs] as const
}

export function getApiServiceCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.service.certificate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.service.certificate.get>>['error'], null>,
>(options?: Parameters<typeof client.api.service.certificate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.service.certificate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServiceCertificateQueryKey>
  >({
    queryKey: getApiServiceCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.service.certificate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiServiceCertificate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.service.certificate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.service.certificate.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.service.certificate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiServiceCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.service.certificate.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiServiceCertificateQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiServiceCertificateRootCaQueryKey() {
  return ['api', '/api/service/certificate/root-ca'] as const
}

export function getApiServiceCertificateRootCaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.service.certificate)['root-ca']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServiceCertificateRootCaQueryKey>
  >({
    queryKey: getApiServiceCertificateRootCaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.service.certificate['root-ca'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiServiceCertificateRootCa<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiServiceCertificateRootCaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.service.certificate)['root-ca']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiServiceCertificateRootCaQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiServiceCertificateServiceNameQueryKey(
  params: Parameters<typeof client.api.service.certificate>[0],
) {
  return ['api', '/api/service/certificate/{service_name}', params] as const
}

export function getApiServiceCertificateServiceNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.service.certificate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.service.certificate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.service.certificate>[0],
  options?: Parameters<ReturnType<typeof client.api.service.certificate>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.service.certificate>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServiceCertificateServiceNameQueryKey>
  >({
    queryKey: getApiServiceCertificateServiceNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.service
        .certificate(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiServiceCertificateServiceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.service.certificate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.service.certificate>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.service.certificate>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.service.certificate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiServiceCertificateServiceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.service.certificate>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiServiceCertificateServiceNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiServiceKnownTypesQueryKey() {
  return ['api', '/api/service/known_types'] as const
}

export function getApiServiceKnownTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.service.known_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.service.known_types.get>>['error'], null>,
>(options?: Parameters<typeof client.api.service.known_types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.service.known_types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServiceKnownTypesQueryKey>
  >({
    queryKey: getApiServiceKnownTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.service.known_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiServiceKnownTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.service.known_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.service.known_types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.service.known_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiServiceKnownTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.service.known_types.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiServiceKnownTypesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiServiceServiceNameQueryKey(params: Parameters<typeof client.api.service>[0]) {
  return ['api', '/api/service/{service_name}', params] as const
}

export function getApiServiceServiceNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.service>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.service>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.service>[0],
  options?: Parameters<ReturnType<typeof client.api.service>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.service>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServiceServiceNameQueryKey>
  >({
    queryKey: getApiServiceServiceNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .service(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiServiceServiceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.service>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.service>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.service>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.service>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiServiceServiceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.service>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiServiceServiceNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiServiceServiceNameMutationKey() {
  return ['api', '/api/service/{service_name}', 'PUT'] as const
}

export function getPutApiServiceServiceNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.service>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.service>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.service>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.service>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.service>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiServiceServiceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.service(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiServiceServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.service>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.service>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.service>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.service>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.service>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiServiceServiceNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiServiceServiceNameMutationKey() {
  return ['api', '/api/service/{service_name}', 'DELETE'] as const
}

export function getDeleteApiServiceServiceNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.service>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.service>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.service>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.service>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.service>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiServiceServiceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.service(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiServiceServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.service>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.service>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.service>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.service>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.service>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiServiceServiceNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiServiceServiceNameDaemonsQueryKey(
  params: Parameters<typeof client.api.service>[0],
) {
  return ['api', '/api/service/{service_name}/daemons', params] as const
}

export function getApiServiceServiceNameDaemonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.service>['daemons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.service>['daemons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.service>[0],
  options?: Parameters<ReturnType<typeof client.api.service>['daemons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.service>['daemons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServiceServiceNameDaemonsQueryKey>
  >({
    queryKey: getApiServiceServiceNameDaemonsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .service(params)
        .daemons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiServiceServiceNameDaemons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.service>['daemons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.service>['daemons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.service>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.service>['daemons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiServiceServiceNameDaemonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.service>['daemons']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiServiceServiceNameDaemonsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiSettingsQueryKey(options?: Parameters<typeof client.api.settings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/settings', keyArgs] as const
}

export function getApiSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSettingsQueryKey>
  >({
    queryKey: getApiSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSettings<
  TData = Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.settings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiSettingsMutationKey() {
  return ['api', '/api/settings', 'PUT'] as const
}

export function getPutApiSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.settings.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.settings.put>[0]
      options?: Parameters<typeof client.api.settings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.settings.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.settings.put>[0]
          options?: Parameters<typeof client.api.settings.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSettingsNameQueryKey(params: Parameters<typeof client.api.settings>[0]) {
  return ['api', '/api/settings/{name}', params] as const
}

export function getApiSettingsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.settings>[0],
  options?: Parameters<ReturnType<typeof client.api.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSettingsNameQueryKey>
  >({
    queryKey: getApiSettingsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSettingsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.settings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSettingsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.settings>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSettingsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutApiSettingsNameMutationKey() {
  return ['api', '/api/settings/{name}', 'PUT'] as const
}

export function getPutApiSettingsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.settings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.settings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.settings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiSettingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.settings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiSettingsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.settings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.settings>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.settings>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.settings>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiSettingsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiSettingsNameMutationKey() {
  return ['api', '/api/settings/{name}', 'DELETE'] as const
}

export function getDeleteApiSettingsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.settings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.settings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.settings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSettingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.settings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiSettingsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.settings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.settings>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.settings>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.settings>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiSettingsNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSmbClusterQueryKey() {
  return ['api', '/api/smb/cluster'] as const
}

export function getApiSmbClusterQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.smb.cluster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.cluster.get>>['error'], null>,
>(options?: Parameters<typeof client.api.smb.cluster.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.smb.cluster.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSmbClusterQueryKey>
  >({
    queryKey: getApiSmbClusterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.smb.cluster.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSmbCluster<
  TData = Extract<Awaited<ReturnType<typeof client.api.smb.cluster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.cluster.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.smb.cluster.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSmbClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.smb.cluster.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSmbClusterQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiSmbClusterMutationKey() {
  return ['api', '/api/smb/cluster', 'POST'] as const
}

export function getPostApiSmbClusterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.cluster.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.smb.cluster.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.smb.cluster.post>[0]
      options?: Parameters<typeof client.api.smb.cluster.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSmbClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.smb.cluster.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiSmbCluster<
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.cluster.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.smb.cluster.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.smb.cluster.post>[0]
          options?: Parameters<typeof client.api.smb.cluster.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSmbClusterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSmbClusterClusterIdQueryKey(
  params: Parameters<typeof client.api.smb.cluster>[0],
) {
  return ['api', '/api/smb/cluster/{cluster_id}', params] as const
}

export function getApiSmbClusterClusterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.cluster>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.cluster>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.smb.cluster>[0],
  options?: Parameters<ReturnType<typeof client.api.smb.cluster>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.smb.cluster>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSmbClusterClusterIdQueryKey>
  >({
    queryKey: getApiSmbClusterClusterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.smb
        .cluster(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSmbClusterClusterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.cluster>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.cluster>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.smb.cluster>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.smb.cluster>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSmbClusterClusterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.smb.cluster>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSmbClusterClusterIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteApiSmbClusterClusterIdMutationKey() {
  return ['api', '/api/smb/cluster/{cluster_id}', 'DELETE'] as const
}

export function getDeleteApiSmbClusterClusterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.cluster>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.smb.cluster>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.smb.cluster>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.smb.cluster>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.smb.cluster>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSmbClusterClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.smb.cluster(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiSmbClusterClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.cluster>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.smb.cluster>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.smb.cluster>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.smb.cluster>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.smb.cluster>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiSmbClusterClusterIdMutationOptions<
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

export function getApiSmbJoinauthQueryKey() {
  return ['api', '/api/smb/joinauth'] as const
}

export function getApiSmbJoinauthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.smb.joinauth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.joinauth.get>>['error'], null>,
>(options?: Parameters<typeof client.api.smb.joinauth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.smb.joinauth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSmbJoinauthQueryKey>
  >({
    queryKey: getApiSmbJoinauthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.smb.joinauth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSmbJoinauth<
  TData = Extract<Awaited<ReturnType<typeof client.api.smb.joinauth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.joinauth.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.smb.joinauth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSmbJoinauthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.smb.joinauth.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSmbJoinauthQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiSmbJoinauthMutationKey() {
  return ['api', '/api/smb/joinauth', 'POST'] as const
}

export function getPostApiSmbJoinauthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.joinauth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.smb.joinauth.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.smb.joinauth.post>[0]
      options?: Parameters<typeof client.api.smb.joinauth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSmbJoinauthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.smb.joinauth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiSmbJoinauth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.joinauth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.smb.joinauth.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.smb.joinauth.post>[0]
          options?: Parameters<typeof client.api.smb.joinauth.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSmbJoinauthMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSmbJoinauthAuthIdQueryKey(
  params: Parameters<typeof client.api.smb.joinauth>[0],
) {
  return ['api', '/api/smb/joinauth/{auth_id}', params] as const
}

export function getApiSmbJoinauthAuthIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.joinauth>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.joinauth>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.smb.joinauth>[0],
  options?: Parameters<ReturnType<typeof client.api.smb.joinauth>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.smb.joinauth>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSmbJoinauthAuthIdQueryKey>
  >({
    queryKey: getApiSmbJoinauthAuthIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.smb
        .joinauth(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSmbJoinauthAuthId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.joinauth>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.joinauth>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.smb.joinauth>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.smb.joinauth>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSmbJoinauthAuthIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.smb.joinauth>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSmbJoinauthAuthIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteApiSmbJoinauthAuthIdMutationKey() {
  return ['api', '/api/smb/joinauth/{auth_id}', 'DELETE'] as const
}

export function getDeleteApiSmbJoinauthAuthIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.joinauth>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.smb.joinauth>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.smb.joinauth>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.smb.joinauth>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.smb.joinauth>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSmbJoinauthAuthIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.smb.joinauth(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiSmbJoinauthAuthId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.joinauth>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.smb.joinauth>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.smb.joinauth>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.smb.joinauth>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.smb.joinauth>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiSmbJoinauthAuthIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSmbShareQueryKey(options?: Parameters<typeof client.api.smb.share.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/smb/share', keyArgs] as const
}

export function getApiSmbShareQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.smb.share.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.share.get>>['error'], null>,
>(options?: Parameters<typeof client.api.smb.share.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.smb.share.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSmbShareQueryKey>
  >({
    queryKey: getApiSmbShareQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.smb.share.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSmbShare<
  TData = Extract<Awaited<ReturnType<typeof client.api.smb.share.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.share.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.smb.share.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSmbShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.smb.share.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSmbShareQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiSmbShareMutationKey() {
  return ['api', '/api/smb/share', 'POST'] as const
}

export function getPostApiSmbShareMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.share.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.smb.share.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.smb.share.post>[0]
      options?: Parameters<typeof client.api.smb.share.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSmbShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.smb.share.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiSmbShare<
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.share.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.smb.share.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.smb.share.post>[0]
          options?: Parameters<typeof client.api.smb.share.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSmbShareMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutApiSmbShareQosMutationKey() {
  return ['api', '/api/smb/share/qos', 'PUT'] as const
}

export function getPutApiSmbShareQosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.share.qos.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.smb.share.qos.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.smb.share.qos.put>[0]
      options?: Parameters<typeof client.api.smb.share.qos.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiSmbShareQosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.smb.share.qos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiSmbShareQos<
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.share.qos.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.smb.share.qos.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.smb.share.qos.put>[0]
          options?: Parameters<typeof client.api.smb.share.qos.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiSmbShareQosMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSmbShareClusterIdShareIdQueryKey(
  params: Parameters<typeof client.api.smb.share>[0],
  params2: Parameters<ReturnType<typeof client.api.smb.share>>[0],
) {
  return ['api', '/api/smb/share/{cluster_id}/{share_id}', params, params2] as const
}

export function getApiSmbShareClusterIdShareIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.smb.share>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.smb.share>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.smb.share>[0],
  params2: Parameters<ReturnType<typeof client.api.smb.share>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.smb.share>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.smb.share>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSmbShareClusterIdShareIdQueryKey>
  >({
    queryKey: getApiSmbShareClusterIdShareIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.smb
        .share(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSmbShareClusterIdShareId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.smb.share>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.smb.share>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.smb.share>[0],
  params2: () => Parameters<ReturnType<typeof client.api.smb.share>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.smb.share>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSmbShareClusterIdShareIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.smb.share>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSmbShareClusterIdShareIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteApiSmbShareClusterIdShareIdMutationKey() {
  return ['api', '/api/smb/share/{cluster_id}/{share_id}', 'DELETE'] as const
}

export function getDeleteApiSmbShareClusterIdShareIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.smb.share>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.smb.share>[0],
  params2: Parameters<ReturnType<typeof client.api.smb.share>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.smb.share>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.smb.share>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.smb.share>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSmbShareClusterIdShareIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.smb.share(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiSmbShareClusterIdShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.smb.share>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.smb.share>[0],
  params2: () => Parameters<ReturnType<typeof client.api.smb.share>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.smb.share>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.api.smb.share>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.api.smb.share>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiSmbShareClusterIdShareIdMutationOptions<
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

export function getApiSmbUsersgroupsQueryKey() {
  return ['api', '/api/smb/usersgroups'] as const
}

export function getApiSmbUsersgroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.smb.usersgroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.usersgroups.get>>['error'], null>,
>(options?: Parameters<typeof client.api.smb.usersgroups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.smb.usersgroups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSmbUsersgroupsQueryKey>
  >({
    queryKey: getApiSmbUsersgroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.smb.usersgroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSmbUsersgroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.smb.usersgroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.usersgroups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.smb.usersgroups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSmbUsersgroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.smb.usersgroups.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSmbUsersgroupsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiSmbUsersgroupsMutationKey() {
  return ['api', '/api/smb/usersgroups', 'POST'] as const
}

export function getPostApiSmbUsersgroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.usersgroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.smb.usersgroups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.smb.usersgroups.post>[0]
      options?: Parameters<typeof client.api.smb.usersgroups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSmbUsersgroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.smb.usersgroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiSmbUsersgroups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.smb.usersgroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.smb.usersgroups.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.smb.usersgroups.post>[0]
          options?: Parameters<typeof client.api.smb.usersgroups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSmbUsersgroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSmbUsersgroupsUsersGroupsIdQueryKey(
  params: Parameters<typeof client.api.smb.usersgroups>[0],
) {
  return ['api', '/api/smb/usersgroups/{users_groups_id}', params] as const
}

export function getApiSmbUsersgroupsUsersGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.usersgroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.usersgroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.smb.usersgroups>[0],
  options?: Parameters<ReturnType<typeof client.api.smb.usersgroups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.smb.usersgroups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSmbUsersgroupsUsersGroupsIdQueryKey>
  >({
    queryKey: getApiSmbUsersgroupsUsersGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.smb
        .usersgroups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSmbUsersgroupsUsersGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.usersgroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.usersgroups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.smb.usersgroups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.smb.usersgroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSmbUsersgroupsUsersGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.smb.usersgroups>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSmbUsersgroupsUsersGroupsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteApiSmbUsersgroupsUsersGroupsIdMutationKey() {
  return ['api', '/api/smb/usersgroups/{users_groups_id}', 'DELETE'] as const
}

export function getDeleteApiSmbUsersgroupsUsersGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.usersgroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.smb.usersgroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.smb.usersgroups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.smb.usersgroups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.smb.usersgroups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSmbUsersgroupsUsersGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.smb.usersgroups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiSmbUsersgroupsUsersGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.smb.usersgroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.smb.usersgroups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.smb.usersgroups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.smb.usersgroups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.smb.usersgroups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiSmbUsersgroupsUsersGroupsIdMutationOptions<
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

export function getApiSummaryQueryKey() {
  return ['api', '/api/summary'] as const
}

export function getApiSummaryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.api.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSummaryQueryKey>
  >({
    queryKey: getApiSummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSummary<
  TData = Extract<Awaited<ReturnType<typeof client.api.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.summary.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiTaskQueryKey(options?: Parameters<typeof client.api.task.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task', keyArgs] as const
}

export function getApiTaskQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task.get>>['error'], null>,
>(options?: Parameters<typeof client.api.task.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.task.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTaskQueryKey>
  >({
    queryKey: getApiTaskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTask<
  TData = Extract<Awaited<ReturnType<typeof client.api.task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.task.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.task.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTaskQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutApiTelemetryMutationKey() {
  return ['api', '/api/telemetry', 'PUT'] as const
}

export function getPutApiTelemetryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.telemetry.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.telemetry.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.telemetry.put>[0]
      options?: Parameters<typeof client.api.telemetry.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTelemetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiTelemetry<
  TError = Exclude<Awaited<ReturnType<typeof client.api.telemetry.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.telemetry.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.telemetry.put>[0]
          options?: Parameters<typeof client.api.telemetry.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTelemetryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTelemetryReportQueryKey() {
  return ['api', '/api/telemetry/report'] as const
}

export function getApiTelemetryReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.report.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.telemetry.report.get>>['error'], null>,
>(options?: Parameters<typeof client.api.telemetry.report.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.telemetry.report.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTelemetryReportQueryKey>
  >({
    queryKey: getApiTelemetryReportQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.telemetry.report.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTelemetryReport<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.report.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.telemetry.report.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.report.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.report.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTelemetryReportQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiUserQueryKey() {
  return ['api', '/api/user'] as const
}

export function getApiUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserQueryKey>
  >({
    queryKey: getApiUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiUser<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUserQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiUserMutationKey() {
  return ['api', '/api/user', 'POST'] as const
}

export function getPostApiUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.post>[0]
      options?: Parameters<typeof client.api.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.post>[0]
          options?: Parameters<typeof client.api.user.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiUserValidatePasswordMutationKey() {
  return ['api', '/api/user/validate_password', 'POST'] as const
}

export function getPostApiUserValidatePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.validate_password.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.user.validate_password.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.validate_password.post>[0]
      options?: Parameters<typeof client.api.user.validate_password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserValidatePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.validate_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiUserValidatePassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.validate_password.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.validate_password.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.validate_password.post>[0]
          options?: Parameters<typeof client.api.user.validate_password.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiUserValidatePasswordMutationOptions<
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

export function getApiUserUsernameQueryKey(params: Parameters<typeof client.api.user>[0]) {
  return ['api', '/api/user/{username}', params] as const
}

export function getApiUserUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: Parameters<ReturnType<typeof client.api.user>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserUsernameQueryKey>
  >({
    queryKey: getApiUserUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiUserUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.user>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUserUsernameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutApiUserUsernameMutationKey() {
  return ['api', '/api/user/{username}', 'PUT'] as const
}

export function getPutApiUserUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.user>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiUserUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.user>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiUserUsernameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiUserUsernameMutationKey() {
  return ['api', '/api/user/{username}', 'DELETE'] as const
}

export function getDeleteApiUserUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.user>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.user>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiUserUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.user>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.user>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiUserUsernameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiUserUsernameChangePasswordMutationKey() {
  return ['api', '/api/user/{username}/change_password', 'POST'] as const
}

export function getPostApiUserUsernameChangePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['change_password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['change_password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user>['change_password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.user>['change_password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserUsernameChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user(params).change_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiUserUsernameChangePassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['change_password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user>['change_password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user>['change_password']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.user>['change_password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiUserUsernameChangePasswordMutationOptions<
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
