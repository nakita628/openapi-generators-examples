import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getTenantIDKey() {
  return ['{tenantID}'] as const
}

export function getTenantIDApplicationsQueryKey(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['applications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/applications', params, keyArgs] as const
}

export function getTenantIDApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['applications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['applications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['applications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDApplicationsQueryKey>
  >({
    queryKey: getTenantIDApplicationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).applications.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDApplications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['applications']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['applications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['applications']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDApplicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostTenantIDApplicationsMutationKey() {
  return ['{tenantID}', '/{tenantID}/applications', 'POST'] as const
}

export function getPostTenantIDApplicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['applications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['applications']['post']>[0]
      options: Parameters<ReturnType<typeof client>['applications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['applications']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['applications']['post']>[0]
          options: Parameters<ReturnType<typeof client>['applications']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTenantIDApplicationsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTenantIDApplicationsApplicationObjectIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTenantIDApplicationsApplicationObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDApplicationsApplicationObjectIdQueryKey>
  >({
    queryKey: getTenantIDApplicationsApplicationObjectIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .applications(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDApplicationsApplicationObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['applications']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDApplicationsApplicationObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDApplicationsApplicationObjectIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteTenantIDApplicationsApplicationObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/applications/{applicationObjectId}', 'DELETE'] as const
}

export function getDeleteTenantIDApplicationsApplicationObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['applications']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDApplicationsApplicationObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).applications(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTenantIDApplicationsApplicationObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['applications']>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTenantIDApplicationsApplicationObjectIdMutationOptions<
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

export function getPatchTenantIDApplicationsApplicationObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/applications/{applicationObjectId}', 'PATCH'] as const
}

export function getPatchTenantIDApplicationsApplicationObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['applications']>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDApplicationsApplicationObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).applications(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchTenantIDApplicationsApplicationObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['applications']>['patch']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchTenantIDApplicationsApplicationObjectIdMutationOptions<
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

export function getPostTenantIDApplicationsApplicationObjectIdLinksOwnersMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/$links/owners',
    'POST',
  ] as const
}

export function getPostTenantIDApplicationsApplicationObjectIdLinksOwnersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDApplicationsApplicationObjectIdLinksOwnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .applications(params2)
        .$links.owners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDApplicationsApplicationObjectIdLinksOwners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']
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
      getPostTenantIDApplicationsApplicationObjectIdLinksOwnersMutationOptions<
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

export function getDeleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectIdMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/$links/owners/{ownerObjectId}',
    'DELETE',
  ] as const
}

export function getDeleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .applications(params2)
        .$links.owners(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['applications']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
            >['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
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
      getDeleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectIdMutationOptions<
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

export function getTenantIDApplicationsApplicationObjectIdKeyCredentialsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/keyCredentials',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTenantIDApplicationsApplicationObjectIdKeyCredentialsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDApplicationsApplicationObjectIdKeyCredentialsQueryKey>
  >({
    queryKey: getTenantIDApplicationsApplicationObjectIdKeyCredentialsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .applications(params2)
        .keyCredentials.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDApplicationsApplicationObjectIdKeyCredentials<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['applications']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDApplicationsApplicationObjectIdKeyCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDApplicationsApplicationObjectIdKeyCredentialsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPatchTenantIDApplicationsApplicationObjectIdKeyCredentialsMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/keyCredentials',
    'PATCH',
  ] as const
}

export function getPatchTenantIDApplicationsApplicationObjectIdKeyCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDApplicationsApplicationObjectIdKeyCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .applications(params2)
        .keyCredentials.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchTenantIDApplicationsApplicationObjectIdKeyCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']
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
      getPatchTenantIDApplicationsApplicationObjectIdKeyCredentialsMutationOptions<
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

export function getTenantIDApplicationsApplicationObjectIdOwnersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/owners',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTenantIDApplicationsApplicationObjectIdOwnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDApplicationsApplicationObjectIdOwnersQueryKey>
  >({
    queryKey: getTenantIDApplicationsApplicationObjectIdOwnersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .applications(params2)
        .owners.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDApplicationsApplicationObjectIdOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['applications']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDApplicationsApplicationObjectIdOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDApplicationsApplicationObjectIdOwnersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getTenantIDApplicationsApplicationObjectIdPasswordCredentialsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/passwordCredentials',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTenantIDApplicationsApplicationObjectIdPasswordCredentialsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDApplicationsApplicationObjectIdPasswordCredentialsQueryKey>
  >({
    queryKey: getTenantIDApplicationsApplicationObjectIdPasswordCredentialsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .applications(params2)
        .passwordCredentials.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDApplicationsApplicationObjectIdPasswordCredentials<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['applications']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDApplicationsApplicationObjectIdPasswordCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDApplicationsApplicationObjectIdPasswordCredentialsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPatchTenantIDApplicationsApplicationObjectIdPasswordCredentialsMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/passwordCredentials',
    'PATCH',
  ] as const
}

export function getPatchTenantIDApplicationsApplicationObjectIdPasswordCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDApplicationsApplicationObjectIdPasswordCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .applications(params2)
        .passwordCredentials.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchTenantIDApplicationsApplicationObjectIdPasswordCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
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
      getPatchTenantIDApplicationsApplicationObjectIdPasswordCredentialsMutationOptions<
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

export function getTenantIDDeletedApplicationsQueryKey(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['deletedApplications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/deletedApplications', params, keyArgs] as const
}

export function getTenantIDDeletedApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['deletedApplications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['deletedApplications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['deletedApplications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['deletedApplications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDDeletedApplicationsQueryKey>
  >({
    queryKey: getTenantIDDeletedApplicationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).deletedApplications.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDDeletedApplications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['deletedApplications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['deletedApplications']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['deletedApplications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDDeletedApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['deletedApplications']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDDeletedApplicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteTenantIDDeletedApplicationsApplicationObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/deletedApplications/{applicationObjectId}', 'DELETE'] as const
}

export function getDeleteTenantIDDeletedApplicationsApplicationObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['deletedApplications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDDeletedApplicationsApplicationObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .deletedApplications(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTenantIDDeletedApplicationsApplicationObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['deletedApplications']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']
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
    const mutationDefaults = getDeleteTenantIDDeletedApplicationsApplicationObjectIdMutationOptions<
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

export function getPostTenantIDDeletedApplicationsObjectIdRestoreMutationKey() {
  return ['{tenantID}', '/{tenantID}/deletedApplications/{objectId}/restore', 'POST'] as const
}

export function getPostTenantIDDeletedApplicationsObjectIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['deletedApplications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDDeletedApplicationsObjectIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .deletedApplications(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDDeletedApplicationsObjectIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['deletedApplications']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']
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
    const mutationDefaults = getPostTenantIDDeletedApplicationsObjectIdRestoreMutationOptions<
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

export function getTenantIDDomainsQueryKey(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/domains', params, keyArgs] as const
}

export function getTenantIDDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['domains']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['domains']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['domains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDDomainsQueryKey>
  >({
    queryKey: getTenantIDDomainsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).domains.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['domains']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['domains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['domains']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTenantIDDomainsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getTenantIDDomainsDomainNameQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['domains']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['domains']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/domains/{domainName}', params, params2, keyArgs] as const
}

export function getTenantIDDomainsDomainNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['domains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['domains']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['domains']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['domains']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDDomainsDomainNameQueryKey>
  >({
    queryKey: getTenantIDDomainsDomainNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .domains(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDDomainsDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['domains']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['domains']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['domains']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDDomainsDomainNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['domains']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDDomainsDomainNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostTenantIDGetObjectsByObjectIdsMutationKey() {
  return ['{tenantID}', '/{tenantID}/getObjectsByObjectIds', 'POST'] as const
}

export function getPostTenantIDGetObjectsByObjectIdsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['getObjectsByObjectIds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['getObjectsByObjectIds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['getObjectsByObjectIds']['post']>[0]
      options: Parameters<ReturnType<typeof client>['getObjectsByObjectIds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDGetObjectsByObjectIdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).getObjectsByObjectIds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDGetObjectsByObjectIds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['getObjectsByObjectIds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['getObjectsByObjectIds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['getObjectsByObjectIds']['post']>[0]
          options: Parameters<ReturnType<typeof client>['getObjectsByObjectIds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTenantIDGetObjectsByObjectIdsMutationOptions<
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

export function getTenantIDGroupsQueryKey(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/groups', params, keyArgs] as const
}

export function getTenantIDGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDGroupsQueryKey>
  >({
    queryKey: getTenantIDGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).groups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['groups']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTenantIDGroupsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostTenantIDGroupsMutationKey() {
  return ['{tenantID}', '/{tenantID}/groups', 'POST'] as const
}

export function getPostTenantIDGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['groups']['post']>[0]
      options: Parameters<ReturnType<typeof client>['groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDGroups<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['groups']['post']>[0]
          options: Parameters<ReturnType<typeof client>['groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTenantIDGroupsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostTenantIDGroupsGroupObjectIdLinksMembersMutationKey() {
  return ['{tenantID}', '/{tenantID}/groups/{groupObjectId}/$links/members', 'POST'] as const
}

export function getPostTenantIDGroupsGroupObjectIdLinksMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDGroupsGroupObjectIdLinksMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .groups(params2)
        .$links.members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDGroupsGroupObjectIdLinksMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']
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
    const mutationDefaults = getPostTenantIDGroupsGroupObjectIdLinksMembersMutationOptions<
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

export function getDeleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectIdMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/groups/{groupObjectId}/$links/members/{memberObjectId}',
    'DELETE',
  ] as const
}

export function getDeleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .groups(params2)
        .$links.members(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['$links']['members']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['$links']['members']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client>['groups']>['$links']['members']
            >['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client>['groups']>['$links']['members']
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
      getDeleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectIdMutationOptions<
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

export function getTenantIDGroupsObjectIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/groups/{objectId}', params, params2, keyArgs] as const
}

export function getTenantIDGroupsObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDGroupsObjectIdQueryKey>
  >({
    queryKey: getTenantIDGroupsObjectIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .groups(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDGroupsObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDGroupsObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDGroupsObjectIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteTenantIDGroupsObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/groups/{objectId}', 'DELETE'] as const
}

export function getDeleteTenantIDGroupsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDGroupsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).groups(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTenantIDGroupsObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTenantIDGroupsObjectIdMutationOptions<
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

export function getPostTenantIDGroupsObjectIdLinksOwnersMutationKey() {
  return ['{tenantID}', '/{tenantID}/groups/{objectId}/$links/owners', 'POST'] as const
}

export function getPostTenantIDGroupsObjectIdLinksOwnersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDGroupsObjectIdLinksOwnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).groups(params2).$links.owners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDGroupsObjectIdLinksOwners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']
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
    const mutationDefaults = getPostTenantIDGroupsObjectIdLinksOwnersMutationOptions<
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

export function getDeleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectIdMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/groups/{objectId}/$links/owners/{ownerObjectId}',
    'DELETE',
  ] as const
}

export function getDeleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .groups(params2)
        .$links.owners(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']
            >['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']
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
    const mutationDefaults = getDeleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectIdMutationOptions<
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

export function getPostTenantIDGroupsObjectIdGetMemberGroupsMutationKey() {
  return ['{tenantID}', '/{tenantID}/groups/{objectId}/getMemberGroups', 'POST'] as const
}

export function getPostTenantIDGroupsObjectIdGetMemberGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDGroupsObjectIdGetMemberGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .groups(params2)
        .getMemberGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDGroupsObjectIdGetMemberGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']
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
    const mutationDefaults = getPostTenantIDGroupsObjectIdGetMemberGroupsMutationOptions<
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

export function getTenantIDGroupsObjectIdMembersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/groups/{objectId}/members', params, params2, keyArgs] as const
}

export function getTenantIDGroupsObjectIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDGroupsObjectIdMembersQueryKey>
  >({
    queryKey: getTenantIDGroupsObjectIdMembersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .groups(params2)
        .members.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDGroupsObjectIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDGroupsObjectIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDGroupsObjectIdMembersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getTenantIDGroupsObjectIdOwnersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/groups/{objectId}/owners', params, params2, keyArgs] as const
}

export function getTenantIDGroupsObjectIdOwnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDGroupsObjectIdOwnersQueryKey>
  >({
    queryKey: getTenantIDGroupsObjectIdOwnersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .groups(params2)
        .owners.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDGroupsObjectIdOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDGroupsObjectIdOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDGroupsObjectIdOwnersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostTenantIDIsMemberOfMutationKey() {
  return ['{tenantID}', '/{tenantID}/isMemberOf', 'POST'] as const
}

export function getPostTenantIDIsMemberOfMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['isMemberOf']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['isMemberOf']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['isMemberOf']['post']>[0]
      options: Parameters<ReturnType<typeof client>['isMemberOf']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDIsMemberOfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).isMemberOf.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDIsMemberOf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['isMemberOf']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['isMemberOf']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['isMemberOf']['post']>[0]
          options: Parameters<ReturnType<typeof client>['isMemberOf']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTenantIDIsMemberOfMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTenantIDMeQueryKey(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['me']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/me', params, keyArgs] as const
}

export function getTenantIDMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['me']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['me']['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['me']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDMeQueryKey>
  >({
    queryKey: getTenantIDMeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).me.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDMe<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['me']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['me']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['me']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTenantIDMeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getTenantIDMeOwnedObjectsQueryKey(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['me']['ownedObjects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/me/ownedObjects', params, keyArgs] as const
}

export function getTenantIDMeOwnedObjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['me']['ownedObjects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['me']['ownedObjects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['me']['ownedObjects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['me']['ownedObjects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDMeOwnedObjectsQueryKey>
  >({
    queryKey: getTenantIDMeOwnedObjectsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).me.ownedObjects.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDMeOwnedObjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['me']['ownedObjects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['me']['ownedObjects']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['me']['ownedObjects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDMeOwnedObjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['me']['ownedObjects']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDMeOwnedObjectsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getTenantIDOauth2PermissionGrantsQueryKey(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/oauth2PermissionGrants', params, keyArgs] as const
}

export function getTenantIDOauth2PermissionGrantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDOauth2PermissionGrantsQueryKey>
  >({
    queryKey: getTenantIDOauth2PermissionGrantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).oauth2PermissionGrants.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDOauth2PermissionGrants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDOauth2PermissionGrantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDOauth2PermissionGrantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostTenantIDOauth2PermissionGrantsMutationKey() {
  return ['{tenantID}', '/{tenantID}/oauth2PermissionGrants', 'POST'] as const
}

export function getPostTenantIDOauth2PermissionGrantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['post']>[0]
      options: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDOauth2PermissionGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).oauth2PermissionGrants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDOauth2PermissionGrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['post']>[0]
          options: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTenantIDOauth2PermissionGrantsMutationOptions<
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

export function getDeleteTenantIDOauth2PermissionGrantsObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/oauth2PermissionGrants/{objectId}', 'DELETE'] as const
}

export function getDeleteTenantIDOauth2PermissionGrantsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDOauth2PermissionGrantsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .oauth2PermissionGrants(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTenantIDOauth2PermissionGrantsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['oauth2PermissionGrants']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']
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
    const mutationDefaults = getDeleteTenantIDOauth2PermissionGrantsObjectIdMutationOptions<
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

export function getTenantIDServicePrincipalsQueryKey(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['servicePrincipals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/servicePrincipals', params, keyArgs] as const
}

export function getTenantIDServicePrincipalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['servicePrincipals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDServicePrincipalsQueryKey>
  >({
    queryKey: getTenantIDServicePrincipalsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).servicePrincipals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDServicePrincipals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDServicePrincipalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['servicePrincipals']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDServicePrincipalsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostTenantIDServicePrincipalsMutationKey() {
  return ['{tenantID}', '/{tenantID}/servicePrincipals', 'POST'] as const
}

export function getPostTenantIDServicePrincipalsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['servicePrincipals']['post']>[0]
      options: Parameters<ReturnType<typeof client>['servicePrincipals']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDServicePrincipalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).servicePrincipals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDServicePrincipals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['servicePrincipals']['post']>[0]
          options: Parameters<ReturnType<typeof client>['servicePrincipals']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTenantIDServicePrincipalsMutationOptions<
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

export function getTenantIDServicePrincipalsObjectIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDServicePrincipalsObjectIdQueryKey>
  >({
    queryKey: getTenantIDServicePrincipalsObjectIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .servicePrincipals(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDServicePrincipalsObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDServicePrincipalsObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDServicePrincipalsObjectIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteTenantIDServicePrincipalsObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/servicePrincipals/{objectId}', 'DELETE'] as const
}

export function getDeleteTenantIDServicePrincipalsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDServicePrincipalsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).servicePrincipals(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTenantIDServicePrincipalsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']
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
    const mutationDefaults = getDeleteTenantIDServicePrincipalsObjectIdMutationOptions<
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

export function getPatchTenantIDServicePrincipalsObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/servicePrincipals/{objectId}', 'PATCH'] as const
}

export function getPatchTenantIDServicePrincipalsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDServicePrincipalsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).servicePrincipals(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchTenantIDServicePrincipalsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']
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
    const mutationDefaults = getPatchTenantIDServicePrincipalsObjectIdMutationOptions<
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

export function getPostTenantIDServicePrincipalsObjectIdLinksOwnersMutationKey() {
  return ['{tenantID}', '/{tenantID}/servicePrincipals/{objectId}/$links/owners', 'POST'] as const
}

export function getPostTenantIDServicePrincipalsObjectIdLinksOwnersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDServicePrincipalsObjectIdLinksOwnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .servicePrincipals(params2)
        .$links.owners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDServicePrincipalsObjectIdLinksOwners<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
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
    const mutationDefaults = getPostTenantIDServicePrincipalsObjectIdLinksOwnersMutationOptions<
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

export function getDeleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectIdMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/$links/owners/{ownerObjectId}',
    'DELETE',
  ] as const
}

export function getDeleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .servicePrincipals(params2)
        .$links.owners(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
            >['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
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
      getDeleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectIdMutationOptions<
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

export function getTenantIDServicePrincipalsObjectIdAppRoleAssignedToQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/appRoleAssignedTo',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsObjectIdAppRoleAssignedToQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDServicePrincipalsObjectIdAppRoleAssignedToQueryKey>
  >({
    queryKey: getTenantIDServicePrincipalsObjectIdAppRoleAssignedToQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .servicePrincipals(params2)
        .appRoleAssignedTo.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDServicePrincipalsObjectIdAppRoleAssignedTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDServicePrincipalsObjectIdAppRoleAssignedToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDServicePrincipalsObjectIdAppRoleAssignedToQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/appRoleAssignments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsQueryKey>
  >({
    queryKey: getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .servicePrincipals(params2)
        .appRoleAssignments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDServicePrincipalsObjectIdAppRoleAssignments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client>['servicePrincipals']
              >['appRoleAssignments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignments']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getTenantIDServicePrincipalsObjectIdKeyCredentialsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/keyCredentials',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsObjectIdKeyCredentialsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDServicePrincipalsObjectIdKeyCredentialsQueryKey>
  >({
    queryKey: getTenantIDServicePrincipalsObjectIdKeyCredentialsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .servicePrincipals(params2)
        .keyCredentials.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDServicePrincipalsObjectIdKeyCredentials<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDServicePrincipalsObjectIdKeyCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDServicePrincipalsObjectIdKeyCredentialsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPatchTenantIDServicePrincipalsObjectIdKeyCredentialsMutationKey() {
  return ['{tenantID}', '/{tenantID}/servicePrincipals/{objectId}/keyCredentials', 'PATCH'] as const
}

export function getPatchTenantIDServicePrincipalsObjectIdKeyCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDServicePrincipalsObjectIdKeyCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .servicePrincipals(params2)
        .keyCredentials.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchTenantIDServicePrincipalsObjectIdKeyCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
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
    const mutationDefaults = getPatchTenantIDServicePrincipalsObjectIdKeyCredentialsMutationOptions<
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

export function getTenantIDServicePrincipalsObjectIdOwnersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/owners',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsObjectIdOwnersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDServicePrincipalsObjectIdOwnersQueryKey>
  >({
    queryKey: getTenantIDServicePrincipalsObjectIdOwnersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .servicePrincipals(params2)
        .owners.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDServicePrincipalsObjectIdOwners<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDServicePrincipalsObjectIdOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDServicePrincipalsObjectIdOwnersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getTenantIDServicePrincipalsObjectIdPasswordCredentialsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/passwordCredentials',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsObjectIdPasswordCredentialsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDServicePrincipalsObjectIdPasswordCredentialsQueryKey>
  >({
    queryKey: getTenantIDServicePrincipalsObjectIdPasswordCredentialsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .servicePrincipals(params2)
        .passwordCredentials.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDServicePrincipalsObjectIdPasswordCredentials<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client>['servicePrincipals']
              >['passwordCredentials']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDServicePrincipalsObjectIdPasswordCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDServicePrincipalsObjectIdPasswordCredentialsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPatchTenantIDServicePrincipalsObjectIdPasswordCredentialsMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/passwordCredentials',
    'PATCH',
  ] as const
}

export function getPatchTenantIDServicePrincipalsObjectIdPasswordCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDServicePrincipalsObjectIdPasswordCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .servicePrincipals(params2)
        .passwordCredentials.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchTenantIDServicePrincipalsObjectIdPasswordCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['servicePrincipals']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client>['servicePrincipals']
              >['passwordCredentials']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client>['servicePrincipals']
            >['passwordCredentials']['patch']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<typeof client>['servicePrincipals']
            >['passwordCredentials']['patch']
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
      getPatchTenantIDServicePrincipalsObjectIdPasswordCredentialsMutationOptions<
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

export function getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipalsByAppId']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipalsByAppId/{applicationID}/objectId',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['servicePrincipalsByAppId']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdQueryKey>
  >({
    queryKey: getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .servicePrincipalsByAppId(params2)
        .objectId.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDServicePrincipalsByAppIdApplicationIDObjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['servicePrincipalsByAppId']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getTenantIDUsersQueryKey(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/users', params, keyArgs] as const
}

export function getTenantIDUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDUsersQueryKey>
  >({
    queryKey: getTenantIDUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['users']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTenantIDUsersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostTenantIDUsersMutationKey() {
  return ['{tenantID}', '/{tenantID}/users', 'POST'] as const
}

export function getPostTenantIDUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['users']['post']>[0]
      options: Parameters<ReturnType<typeof client>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDUsers<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['users']['post']>[0]
          options: Parameters<ReturnType<typeof client>['users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTenantIDUsersMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostTenantIDUsersObjectIdGetMemberGroupsMutationKey() {
  return ['{tenantID}', '/{tenantID}/users/{objectId}/getMemberGroups', 'POST'] as const
}

export function getPostTenantIDUsersObjectIdGetMemberGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDUsersObjectIdGetMemberGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        .getMemberGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTenantIDUsersObjectIdGetMemberGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']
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
    const mutationDefaults = getPostTenantIDUsersObjectIdGetMemberGroupsMutationOptions<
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

export function getTenantIDUsersUpnOrObjectIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['users']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/users/{upnOrObjectId}', params, params2, keyArgs] as const
}

export function getTenantIDUsersUpnOrObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>['users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTenantIDUsersUpnOrObjectIdQueryKey>
  >({
    queryKey: getTenantIDUsersUpnOrObjectIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTenantIDUsersUpnOrObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantIDUsersUpnOrObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['users']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTenantIDUsersUpnOrObjectIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteTenantIDUsersUpnOrObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/users/{upnOrObjectId}', 'DELETE'] as const
}

export function getDeleteTenantIDUsersUpnOrObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['users']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['users']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDUsersUpnOrObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).users(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTenantIDUsersUpnOrObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['users']>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>['users']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTenantIDUsersUpnOrObjectIdMutationOptions<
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

export function getPatchTenantIDUsersUpnOrObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/users/{upnOrObjectId}', 'PATCH'] as const
}

export function getPatchTenantIDUsersUpnOrObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['users']>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['users']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDUsersUpnOrObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).users(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchTenantIDUsersUpnOrObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['users']>['patch']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>['users']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchTenantIDUsersUpnOrObjectIdMutationOptions<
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
