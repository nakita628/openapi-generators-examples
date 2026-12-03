import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getKKey() {
  return ['k'] as const
}

export function getKGuestGuestSpaceIdV1AppJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1['app.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppAclJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/acl.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppAclJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppAclJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppAclJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app['acl.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppAclJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppAclJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppAclJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppAclJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1AppAclJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/app/acl.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1AppAclJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1AppAclJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1.app['acl.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1AppAclJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1AppAclJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppActionsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/actions.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppActionsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppActionsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppActionsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app['actions.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppActionsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppActionsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppActionsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppActionsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppActionsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppActionsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppAdminNotesJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/adminNotes.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppAdminNotesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppAdminNotesJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppAdminNotesJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app['adminNotes.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppAdminNotesJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppAdminNotesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppAdminNotesJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppAdminNotesJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppAdminNotesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppAdminNotesJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppCustomizeJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/customize.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppCustomizeJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppCustomizeJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppCustomizeJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app['customize.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppCustomizeJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppCustomizeJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppCustomizeJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppCustomizeJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppCustomizeJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppCustomizeJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppFormFieldsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/form/fields.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppFormFieldsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppFormFieldsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppFormFieldsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app.form['fields.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppFormFieldsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppFormFieldsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppFormFieldsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppFormFieldsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppFormFieldsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppFormFieldsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppFormLayoutJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/form/layout.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppFormLayoutJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppFormLayoutJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppFormLayoutJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app.form['layout.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppFormLayoutJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppFormLayoutJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppFormLayoutJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppFormLayoutJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppFormLayoutJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppFormLayoutJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1AppMoveJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/app/move.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1AppMoveJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1AppMoveJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1.app['move.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1AppMoveJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1AppMoveJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppNotificationsGeneralJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/app/notifications/general.json',
    params,
    keyArgs,
  ] as const
}

export function getKGuestGuestSpaceIdV1AppNotificationsGeneralJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppNotificationsGeneralJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppNotificationsGeneralJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app.notifications['general.json'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppNotificationsGeneralJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppNotificationsGeneralJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppNotificationsGeneralJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppNotificationsGeneralJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppNotificationsGeneralJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppNotificationsGeneralJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/app/notifications/perRecord.json',
    params,
    keyArgs,
  ] as const
}

export function getKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app.notifications['perRecord.json'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppNotificationsPerRecordJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['app']['notifications']['perRecord.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppNotificationsPerRecordJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['app']['notifications']['perRecord.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppNotificationsReminderJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/app/notifications/reminder.json',
    params,
    keyArgs,
  ] as const
}

export function getKGuestGuestSpaceIdV1AppNotificationsReminderJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppNotificationsReminderJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppNotificationsReminderJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app.notifications['reminder.json'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppNotificationsReminderJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['app']['notifications']['reminder.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppNotificationsReminderJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppNotificationsReminderJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppNotificationsReminderJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['app']['notifications']['reminder.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppNotificationsReminderJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppNotificationsReminderJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppPluginsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/plugins.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppPluginsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppPluginsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppPluginsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app['plugins.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppPluginsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppPluginsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppPluginsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppPluginsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppPluginsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppPluginsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppReportsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/reports.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppReportsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppReportsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppReportsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app['reports.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppReportsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppReportsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppReportsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppReportsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppReportsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppReportsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppSettingsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/settings.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppSettingsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppSettingsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppSettingsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app['settings.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppSettingsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppSettingsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppSettingsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppSettingsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppSettingsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppSettingsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppStatusJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/status.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppStatusJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppStatusJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppStatusJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app['status.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppStatusJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppStatusJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppStatusJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppStatusJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppStatusJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppStatusJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppViewsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/views.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppViewsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppViewsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppViewsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.app['views.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppViewsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppViewsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppViewsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppViewsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppViewsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppViewsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/apps.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1['apps.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1AppsStatisticsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<
    ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/apps/statistics.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1AppsStatisticsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<
    ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1AppsStatisticsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1AppsStatisticsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.apps['statistics.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1AppsStatisticsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppsStatisticsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1AppsStatisticsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1AppsStatisticsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1AppsStatisticsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1AppsStatisticsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1BulkRequestJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/bulkRequest.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1BulkRequestJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1BulkRequestJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1['bulkRequest.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1BulkRequestJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1BulkRequestJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1FieldAclJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/field/acl.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1FieldAclJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1FieldAclJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1FieldAclJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.field['acl.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1FieldAclJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1FieldAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1FieldAclJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1FieldAclJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1FieldAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1FieldAclJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1FieldAclJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/field/acl.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1FieldAclJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1FieldAclJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1.field['acl.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1FieldAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1FieldAclJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1FileJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/file.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1FileJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1FileJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1FileJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1['file.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1FileJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1FileJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1FileJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1FileJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1FileJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1FileJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1FileJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/file.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1FileJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1FileJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['file.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1FileJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1FileJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1FormJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/form.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1FormJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1FormJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1FormJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1['form.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1FormJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1FormJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1FormJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1FormJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1FormJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1FormJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1GuestsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/guests.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1GuestsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1GuestsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['guests.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1GuestsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1GuestsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKGuestGuestSpaceIdV1GuestsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/guests.json', 'DELETE'] as const
}

export function getDeleteKGuestGuestSpaceIdV1GuestsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKGuestGuestSpaceIdV1GuestsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['guests.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKGuestGuestSpaceIdV1GuestsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKGuestGuestSpaceIdV1GuestsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PluginJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/plugin.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PluginJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PluginJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['plugin.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PluginJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1PluginJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1PluginJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/plugin.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1PluginJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1PluginJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['plugin.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1PluginJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1PluginJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKGuestGuestSpaceIdV1PluginJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/plugin.json', 'DELETE'] as const
}

export function getDeleteKGuestGuestSpaceIdV1PluginJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKGuestGuestSpaceIdV1PluginJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['plugin.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKGuestGuestSpaceIdV1PluginJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKGuestGuestSpaceIdV1PluginJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PluginAppsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/plugin/apps.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PluginAppsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PluginAppsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PluginAppsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.plugin['apps.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PluginAppsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PluginAppsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PluginAppsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PluginAppsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PluginAppsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PluginAppsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PluginsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/plugins.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PluginsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PluginsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PluginsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1['plugins.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PluginsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PluginsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PluginsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PluginsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PluginsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PluginsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PluginsRequiredJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<
    ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/plugins/required.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PluginsRequiredJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<
    ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PluginsRequiredJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PluginsRequiredJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.plugins['required.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PluginsRequiredJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PluginsRequiredJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PluginsRequiredJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PluginsRequiredJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PluginsRequiredJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PluginsRequiredJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1PreviewAppJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1PreviewAppJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1PreviewAppJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview['app.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1PreviewAppJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1PreviewAppJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppAclJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/acl.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppAclJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppAclJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppAclJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['acl.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppAclJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppAclJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppAclJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppAclJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewAppAclJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/acl.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewAppAclJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewAppAclJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['acl.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewAppAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1PreviewAppAclJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppActionsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/actions.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppActionsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppActionsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppActionsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['actions.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppActionsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppActionsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppActionsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppActionsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppActionsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppActionsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewAppActionsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/actions.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewAppActionsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewAppActionsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['actions.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewAppActionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1PreviewAppActionsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/adminNotes.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['adminNotes.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppAdminNotesJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppAdminNotesJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/adminNotes.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['adminNotes.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewAppAdminNotesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppCustomizeJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/customize.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppCustomizeJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppCustomizeJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppCustomizeJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['customize.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppCustomizeJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppCustomizeJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppCustomizeJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppCustomizeJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppCustomizeJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppCustomizeJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewAppCustomizeJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/customize.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewAppCustomizeJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewAppCustomizeJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['customize.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewAppCustomizeJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1PreviewAppCustomizeJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppDeployJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/deploy.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppDeployJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppDeployJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppDeployJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['deploy.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppDeployJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppDeployJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppDeployJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppDeployJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppDeployJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppDeployJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1PreviewAppDeployJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/deploy.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1PreviewAppDeployJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1PreviewAppDeployJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['deploy.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1PreviewAppDeployJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1PreviewAppDeployJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app.form['fields.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppFormFieldsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['form']['fields.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppFormFieldsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['form']['fields.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app.form['fields.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['form']['fields.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app.form['fields.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['form']['fields.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json', 'DELETE'] as const
}

export function getDeleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app.form['fields.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['form']['fields.json']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['form']['fields.json']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['form']['fields.json']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/form/layout.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app.form['layout.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppFormLayoutJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['form']['layout.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppFormLayoutJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['form']['layout.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/form/layout.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app.form['layout.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewAppFormLayoutJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['form']['layout.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<
      typeof client.k.guest
    >['v1']['preview']['app']['notifications']['general.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/preview/app/notifications/general.json',
    params,
    keyArgs,
  ] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['general.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['general.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<
      typeof client.k.guest
    >['v1']['preview']['app']['notifications']['general.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['general.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app.notifications['general.json'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['general.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['general.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['general.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.k.guest
      >['v1']['preview']['app']['notifications']['general.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['general.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['general.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['general.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.k.guest
      >['v1']['preview']['app']['notifications']['general.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/notifications/general.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['general.json']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['general.json']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['general.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['general.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app.notifications['general.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['general.json']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['general.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['general.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['general.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<
      typeof client.k.guest
    >['v1']['preview']['app']['notifications']['perRecord.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/preview/app/notifications/perRecord.json',
    params,
    keyArgs,
  ] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['perRecord.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['perRecord.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<
      typeof client.k.guest
    >['v1']['preview']['app']['notifications']['perRecord.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['perRecord.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app.notifications['perRecord.json'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['perRecord.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['perRecord.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['perRecord.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.k.guest
      >['v1']['preview']['app']['notifications']['perRecord.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['perRecord.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['perRecord.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['perRecord.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.k.guest
      >['v1']['preview']['app']['notifications']['perRecord.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonMutationKey() {
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/preview/app/notifications/perRecord.json',
    'PUT',
  ] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['perRecord.json']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['perRecord.json']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['perRecord.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['perRecord.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app.notifications['perRecord.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['perRecord.json']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['perRecord.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['perRecord.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['perRecord.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<
      typeof client.k.guest
    >['v1']['preview']['app']['notifications']['reminder.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/preview/app/notifications/reminder.json',
    params,
    keyArgs,
  ] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['reminder.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['reminder.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<
      typeof client.k.guest
    >['v1']['preview']['app']['notifications']['reminder.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['reminder.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app.notifications['reminder.json'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['reminder.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['reminder.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['reminder.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.k.guest
      >['v1']['preview']['app']['notifications']['reminder.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['reminder.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['reminder.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['reminder.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.k.guest
      >['v1']['preview']['app']['notifications']['reminder.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/notifications/reminder.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['reminder.json']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['reminder.json']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['reminder.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['reminder.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app.notifications['reminder.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['reminder.json']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['reminder.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['reminder.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['reminder.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppPluginsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/plugins.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppPluginsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppPluginsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppPluginsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['plugins.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppPluginsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppPluginsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppPluginsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppPluginsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppPluginsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppPluginsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1PreviewAppPluginsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/plugins.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1PreviewAppPluginsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1PreviewAppPluginsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['plugins.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1PreviewAppPluginsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1PreviewAppPluginsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppReportsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/reports.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppReportsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppReportsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppReportsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['reports.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppReportsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppReportsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppReportsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppReportsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppReportsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppReportsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewAppReportsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/reports.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewAppReportsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewAppReportsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['reports.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewAppReportsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1PreviewAppReportsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppSettingsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/settings.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppSettingsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppSettingsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppSettingsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['settings.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppSettingsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppSettingsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppSettingsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppSettingsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppSettingsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppSettingsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewAppSettingsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/settings.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewAppSettingsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewAppSettingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['settings.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewAppSettingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1PreviewAppSettingsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppStatusJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/status.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppStatusJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppStatusJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppStatusJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['status.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppStatusJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppStatusJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppStatusJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppStatusJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppStatusJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppStatusJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewAppStatusJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/status.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewAppStatusJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewAppStatusJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['status.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewAppStatusJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1PreviewAppStatusJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewAppViewsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/views.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewAppViewsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppViewsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewAppViewsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['views.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewAppViewsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppViewsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppViewsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewAppViewsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewAppViewsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewAppViewsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewAppViewsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/views.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewAppViewsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewAppViewsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.app['views.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewAppViewsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1PreviewAppViewsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewFieldAclJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/field/acl.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewFieldAclJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewFieldAclJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewFieldAclJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.field['acl.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewFieldAclJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewFieldAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewFieldAclJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewFieldAclJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewFieldAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewFieldAclJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewFieldAclJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/field/acl.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewFieldAclJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewFieldAclJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.field['acl.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewFieldAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1PreviewFieldAclJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewFormJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/form.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewFormJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewFormJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewFormJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview['form.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewFormJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewFormJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewFormJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewFormJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewFormJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewFormJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1PreviewRecordAclJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/record/acl.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1PreviewRecordAclJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1PreviewRecordAclJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1PreviewRecordAclJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.record['acl.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1PreviewRecordAclJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewRecordAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewRecordAclJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1PreviewRecordAclJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1PreviewRecordAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1PreviewRecordAclJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1PreviewRecordAclJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/record/acl.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1PreviewRecordAclJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1PreviewRecordAclJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.preview.record['acl.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1PreviewRecordAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1PreviewRecordAclJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1RecordJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/record.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1RecordJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1RecordJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1RecordJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1['record.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1RecordJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1RecordJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1RecordJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1RecordJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1RecordJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1RecordJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1RecordJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1RecordJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1RecordJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['record.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1RecordJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1RecordJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1RecordJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1RecordJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1RecordJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['record.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1RecordJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1RecordJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1RecordAclJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/record/acl.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1RecordAclJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1RecordAclJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1RecordAclJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.record['acl.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1RecordAclJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1RecordAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1RecordAclJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1RecordAclJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1RecordAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1RecordAclJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1RecordAclJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record/acl.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1RecordAclJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1RecordAclJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1.record['acl.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1RecordAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1RecordAclJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1RecordAssigneesJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record/assignees.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1RecordAssigneesJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1RecordAssigneesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.record['assignees.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1RecordAssigneesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1RecordAssigneesJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1RecordCommentJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record/comment.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1RecordCommentJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1RecordCommentJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.record['comment.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1RecordCommentJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1RecordCommentJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKGuestGuestSpaceIdV1RecordCommentJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record/comment.json', 'DELETE'] as const
}

export function getDeleteKGuestGuestSpaceIdV1RecordCommentJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKGuestGuestSpaceIdV1RecordCommentJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.record['comment.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKGuestGuestSpaceIdV1RecordCommentJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKGuestGuestSpaceIdV1RecordCommentJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1RecordCommentsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/record/comments.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1RecordCommentsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1RecordCommentsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1RecordCommentsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.record['comments.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1RecordCommentsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1RecordCommentsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1RecordCommentsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1RecordCommentsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1RecordCommentsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1RecordCommentsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1RecordStatusJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record/status.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1RecordStatusJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1RecordStatusJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.record['status.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1RecordStatusJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1RecordStatusJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1RecordsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/records.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1RecordsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1RecordsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1RecordsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1['records.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1RecordsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1RecordsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1RecordsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1RecordsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1RecordsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1RecordsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1RecordsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/records.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1RecordsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1RecordsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['records.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1RecordsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1RecordsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1RecordsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/records.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1RecordsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1RecordsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['records.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1RecordsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1RecordsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKGuestGuestSpaceIdV1RecordsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/records.json', 'DELETE'] as const
}

export function getDeleteKGuestGuestSpaceIdV1RecordsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKGuestGuestSpaceIdV1RecordsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['records.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKGuestGuestSpaceIdV1RecordsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKGuestGuestSpaceIdV1RecordsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1RecordsAclEvaluateJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/records/acl/evaluate.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1RecordsAclEvaluateJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1RecordsAclEvaluateJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1RecordsAclEvaluateJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.records.acl['evaluate.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1RecordsAclEvaluateJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1RecordsAclEvaluateJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1RecordsAclEvaluateJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1RecordsAclEvaluateJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1RecordsAclEvaluateJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1RecordsAclEvaluateJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1RecordsCursorJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/records/cursor.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1RecordsCursorJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1RecordsCursorJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1RecordsCursorJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.records['cursor.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1RecordsCursorJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1RecordsCursorJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1RecordsCursorJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1RecordsCursorJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1RecordsCursorJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1RecordsCursorJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1RecordsCursorJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/records/cursor.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1RecordsCursorJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1RecordsCursorJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.records['cursor.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1RecordsCursorJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1RecordsCursorJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKGuestGuestSpaceIdV1RecordsCursorJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/records/cursor.json', 'DELETE'] as const
}

export function getDeleteKGuestGuestSpaceIdV1RecordsCursorJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKGuestGuestSpaceIdV1RecordsCursorJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.records['cursor.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKGuestGuestSpaceIdV1RecordsCursorJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKGuestGuestSpaceIdV1RecordsCursorJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1RecordsStatusJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/records/status.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1RecordsStatusJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1RecordsStatusJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.records['status.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1RecordsStatusJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1RecordsStatusJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1SearchJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/search.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1SearchJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1SearchJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['search.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1SearchJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1SearchJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1SpaceJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/space.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1SpaceJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1SpaceJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1SpaceJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1['space.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1SpaceJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1SpaceJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1SpaceJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1SpaceJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1SpaceJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1SpaceJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1SpaceJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1SpaceJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1SpaceJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['space.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1SpaceJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1SpaceJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKGuestGuestSpaceIdV1SpaceJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space.json', 'DELETE'] as const
}

export function getDeleteKGuestGuestSpaceIdV1SpaceJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKGuestGuestSpaceIdV1SpaceJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1['space.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKGuestGuestSpaceIdV1SpaceJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKGuestGuestSpaceIdV1SpaceJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1SpaceBodyJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space/body.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1SpaceBodyJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1SpaceBodyJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest(params).v1.space['body.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1SpaceBodyJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1SpaceBodyJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1SpaceGuestsJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space/guests.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1SpaceGuestsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1SpaceGuestsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.space['guests.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1SpaceGuestsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1SpaceGuestsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1SpaceMembersJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/space/members.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1SpaceMembersJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1SpaceMembersJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1SpaceMembersJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.space['members.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1SpaceMembersJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1SpaceMembersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1SpaceMembersJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1SpaceMembersJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1SpaceMembersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1SpaceMembersJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1SpaceMembersJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space/members.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1SpaceMembersJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1SpaceMembersJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.space['members.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1SpaceMembersJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1SpaceMembersJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutKGuestGuestSpaceIdV1SpaceThreadJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space/thread.json', 'PUT'] as const
}

export function getPutKGuestGuestSpaceIdV1SpaceThreadJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKGuestGuestSpaceIdV1SpaceThreadJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.space['thread.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKGuestGuestSpaceIdV1SpaceThreadJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKGuestGuestSpaceIdV1SpaceThreadJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1SpaceThreadJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space/thread.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1SpaceThreadJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1SpaceThreadJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.space['thread.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1SpaceThreadJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1SpaceThreadJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1SpaceThreadCommentJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space/thread/comment.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1SpaceThreadCommentJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1SpaceThreadCommentJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.space.thread['comment.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1SpaceThreadCommentJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1SpaceThreadCommentJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKGuestGuestSpaceIdV1SpacesStatisticsJsonQueryKey(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<
    ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/spaces/statistics.json', params, keyArgs] as const
}

export function getKGuestGuestSpaceIdV1SpacesStatisticsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<
    ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKGuestGuestSpaceIdV1SpacesStatisticsJsonQueryKey>
  >({
    queryKey: getKGuestGuestSpaceIdV1SpacesStatisticsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.spaces['statistics.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKGuestGuestSpaceIdV1SpacesStatisticsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1SpacesStatisticsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getKGuestGuestSpaceIdV1SpacesStatisticsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKGuestGuestSpaceIdV1SpacesStatisticsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKGuestGuestSpaceIdV1SpacesStatisticsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getKGuestGuestSpaceIdV1SpacesStatisticsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostKGuestGuestSpaceIdV1TemplateSpaceJsonMutationKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/template/space.json', 'POST'] as const
}

export function getPostKGuestGuestSpaceIdV1TemplateSpaceJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.k.guest>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestGuestSpaceIdV1TemplateSpaceJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k
        .guest(params)
        .v1.template['space.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestGuestSpaceIdV1TemplateSpaceJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestGuestSpaceIdV1TemplateSpaceJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKGuestV1SearchJsonMutationKey() {
  return ['k', '/k/guest/v1/search.json', 'POST'] as const
}

export function getPostKGuestV1SearchJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.guest.v1)['search.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.guest.v1)['search.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.guest.v1)['search.json']['post']>[0]
      options?: Parameters<(typeof client.k.guest.v1)['search.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKGuestV1SearchJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.guest.v1['search.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKGuestV1SearchJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.guest.v1)['search.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.guest.v1)['search.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.guest.v1)['search.json']['post']>[0]
          options?: Parameters<(typeof client.k.guest.v1)['search.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKGuestV1SearchJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1AppJsonQueryKey(
  options: Parameters<(typeof client.k.v1)['app.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app.json', keyArgs] as const
}

export function getKV1AppJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client.k.v1)['app.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppJsonQueryKey>
  >({
    queryKey: getKV1AppJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1['app.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1)['app.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1AppJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1)['app.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1AppJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1AppAclJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app)['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/acl.json', keyArgs] as const
}

export function getKV1AppAclJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client.k.v1.app)['acl.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppAclJsonQueryKey>
  >({
    queryKey: getKV1AppAclJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app['acl.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppAclJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1AppAclJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppAclJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1AppAclJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1AppAclJsonMutationKey() {
  return ['k', '/k/v1/app/acl.json', 'PUT'] as const
}

export function getPutKV1AppAclJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.app)['acl.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.app)['acl.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1AppAclJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.app['acl.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1AppAclJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.app)['acl.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.app)['acl.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1AppAclJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1AppActionsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app)['actions.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/actions.json', keyArgs] as const
}

export function getKV1AppActionsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.app)['actions.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppActionsJsonQueryKey>
  >({
    queryKey: getKV1AppActionsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app['actions.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppActionsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppActionsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['actions.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1AppActionsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppActionsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppActionsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['actions.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1AppActionsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1AppAdminNotesJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app)['adminNotes.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/adminNotes.json', keyArgs] as const
}

export function getKV1AppAdminNotesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.app)['adminNotes.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppAdminNotesJsonQueryKey>
  >({
    queryKey: getKV1AppAdminNotesJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app['adminNotes.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppAdminNotesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppAdminNotesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['adminNotes.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1AppAdminNotesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppAdminNotesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppAdminNotesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['adminNotes.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1AppAdminNotesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1AppCustomizeJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app)['customize.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/customize.json', keyArgs] as const
}

export function getKV1AppCustomizeJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.app)['customize.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppCustomizeJsonQueryKey>
  >({
    queryKey: getKV1AppCustomizeJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app['customize.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppCustomizeJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppCustomizeJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['customize.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1AppCustomizeJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppCustomizeJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppCustomizeJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['customize.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1AppCustomizeJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1AppFormFieldsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app.form)['fields.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/form/fields.json', keyArgs] as const
}

export function getKV1AppFormFieldsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.app.form)['fields.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppFormFieldsJsonQueryKey>
  >({
    queryKey: getKV1AppFormFieldsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app.form['fields.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppFormFieldsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppFormFieldsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app.form)['fields.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1AppFormFieldsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppFormFieldsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppFormFieldsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app.form)['fields.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1AppFormFieldsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1AppFormLayoutJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app.form)['layout.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/form/layout.json', keyArgs] as const
}

export function getKV1AppFormLayoutJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.app.form)['layout.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppFormLayoutJsonQueryKey>
  >({
    queryKey: getKV1AppFormLayoutJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app.form['layout.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppFormLayoutJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppFormLayoutJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app.form)['layout.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1AppFormLayoutJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppFormLayoutJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppFormLayoutJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app.form)['layout.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1AppFormLayoutJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKV1AppMoveJsonMutationKey() {
  return ['k', '/k/v1/app/move.json', 'POST'] as const
}

export function getPostKV1AppMoveJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['move.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['move.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.app)['move.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.app)['move.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1AppMoveJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.app['move.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1AppMoveJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['move.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['move.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.app)['move.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1.app)['move.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1AppMoveJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1AppNotificationsGeneralJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app.notifications)['general.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/notifications/general.json', keyArgs] as const
}

export function getKV1AppNotificationsGeneralJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.app.notifications)['general.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppNotificationsGeneralJsonQueryKey>
  >({
    queryKey: getKV1AppNotificationsGeneralJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app.notifications['general.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppNotificationsGeneralJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppNotificationsGeneralJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app.notifications)['general.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKV1AppNotificationsGeneralJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKV1AppNotificationsGeneralJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppNotificationsGeneralJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app.notifications)['general.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKV1AppNotificationsGeneralJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKV1AppNotificationsPerRecordJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/notifications/perRecord.json', keyArgs] as const
}

export function getKV1AppNotificationsPerRecordJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppNotificationsPerRecordJsonQueryKey>
  >({
    queryKey: getKV1AppNotificationsPerRecordJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app.notifications['perRecord.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppNotificationsPerRecordJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppNotificationsPerRecordJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKV1AppNotificationsPerRecordJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKV1AppNotificationsPerRecordJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppNotificationsPerRecordJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKV1AppNotificationsPerRecordJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKV1AppNotificationsReminderJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app.notifications)['reminder.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/notifications/reminder.json', keyArgs] as const
}

export function getKV1AppNotificationsReminderJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.app.notifications)['reminder.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppNotificationsReminderJsonQueryKey>
  >({
    queryKey: getKV1AppNotificationsReminderJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app.notifications['reminder.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppNotificationsReminderJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppNotificationsReminderJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app.notifications)['reminder.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKV1AppNotificationsReminderJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKV1AppNotificationsReminderJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppNotificationsReminderJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app.notifications)['reminder.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKV1AppNotificationsReminderJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKV1AppPluginsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app)['plugins.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/plugins.json', keyArgs] as const
}

export function getKV1AppPluginsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.app)['plugins.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppPluginsJsonQueryKey>
  >({
    queryKey: getKV1AppPluginsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app['plugins.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppPluginsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppPluginsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['plugins.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1AppPluginsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppPluginsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppPluginsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['plugins.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1AppPluginsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1AppReportsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app)['reports.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/reports.json', keyArgs] as const
}

export function getKV1AppReportsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.app)['reports.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppReportsJsonQueryKey>
  >({
    queryKey: getKV1AppReportsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app['reports.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppReportsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppReportsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['reports.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1AppReportsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppReportsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppReportsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['reports.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1AppReportsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1AppSettingsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app)['settings.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/settings.json', keyArgs] as const
}

export function getKV1AppSettingsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.app)['settings.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppSettingsJsonQueryKey>
  >({
    queryKey: getKV1AppSettingsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app['settings.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppSettingsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppSettingsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['settings.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1AppSettingsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppSettingsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppSettingsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['settings.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1AppSettingsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1AppStatusJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app)['status.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/status.json', keyArgs] as const
}

export function getKV1AppStatusJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.app)['status.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppStatusJsonQueryKey>
  >({
    queryKey: getKV1AppStatusJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app['status.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppStatusJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppStatusJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['status.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1AppStatusJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppStatusJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppStatusJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['status.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1AppStatusJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1AppViewsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.app)['views.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/views.json', keyArgs] as const
}

export function getKV1AppViewsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.app)['views.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppViewsJsonQueryKey>
  >({
    queryKey: getKV1AppViewsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.app['views.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppViewsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppViewsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['views.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1AppViewsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppViewsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppViewsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.app)['views.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1AppViewsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1AppsJsonQueryKey(
  options?: Parameters<(typeof client.k.v1)['apps.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/apps.json', keyArgs] as const
}

export function getKV1AppsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.k.v1)['apps.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppsJsonQueryKey>
  >({
    queryKey: getKV1AppsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1['apps.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.k.v1)['apps.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKV1AppsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.k.v1)['apps.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKV1AppsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1AppsStatisticsJsonQueryKey(
  options?: Parameters<(typeof client.k.v1.apps)['statistics.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/apps/statistics.json', keyArgs] as const
}

export function getKV1AppsStatisticsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.k.v1.apps)['statistics.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1AppsStatisticsJsonQueryKey>
  >({
    queryKey: getKV1AppsStatisticsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.apps['statistics.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1AppsStatisticsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppsStatisticsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.k.v1.apps)['statistics.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKV1AppsStatisticsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1AppsStatisticsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1AppsStatisticsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.k.v1.apps)['statistics.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKV1AppsStatisticsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKV1BulkRequestJsonMutationKey() {
  return ['k', '/k/v1/bulkRequest.json', 'POST'] as const
}

export function getPostKV1BulkRequestJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['bulkRequest.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['bulkRequest.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['bulkRequest.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['bulkRequest.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1BulkRequestJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['bulkRequest.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1BulkRequestJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['bulkRequest.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['bulkRequest.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['bulkRequest.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1)['bulkRequest.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1BulkRequestJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1FieldAclJsonQueryKey(
  options: Parameters<(typeof client.k.v1.field)['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/field/acl.json', keyArgs] as const
}

export function getKV1FieldAclJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.field)['acl.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1FieldAclJsonQueryKey>
  >({
    queryKey: getKV1FieldAclJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.field['acl.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1FieldAclJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1FieldAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.field)['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1FieldAclJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1FieldAclJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1FieldAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.field)['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1FieldAclJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1FieldAclJsonMutationKey() {
  return ['k', '/k/v1/field/acl.json', 'PUT'] as const
}

export function getPutKV1FieldAclJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.field)['acl.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.field)['acl.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1FieldAclJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.field['acl.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1FieldAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.field)['acl.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.field)['acl.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1FieldAclJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1FileJsonQueryKey(
  options: Parameters<(typeof client.k.v1)['file.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/file.json', keyArgs] as const
}

export function getKV1FileJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client.k.v1)['file.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKV1FileJsonQueryKey>
  >({
    queryKey: getKV1FileJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1['file.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1FileJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1FileJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1)['file.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1FileJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1FileJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1FileJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1)['file.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1FileJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKV1FileJsonMutationKey() {
  return ['k', '/k/v1/file.json', 'POST'] as const
}

export function getPostKV1FileJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['file.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['file.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['file.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['file.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1FileJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['file.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1FileJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['file.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['file.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['file.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1)['file.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1FileJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1FormJsonQueryKey(
  options: Parameters<(typeof client.k.v1)['form.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/form.json', keyArgs] as const
}

export function getKV1FormJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client.k.v1)['form.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKV1FormJsonQueryKey>
  >({
    queryKey: getKV1FormJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1['form.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1FormJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1FormJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1)['form.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1FormJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1FormJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1FormJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1)['form.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1FormJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKV1GuestsJsonMutationKey() {
  return ['k', '/k/v1/guests.json', 'POST'] as const
}

export function getPostKV1GuestsJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['guests.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['guests.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['guests.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['guests.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1GuestsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['guests.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1GuestsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['guests.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['guests.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['guests.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1)['guests.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1GuestsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKV1GuestsJsonMutationKey() {
  return ['k', '/k/v1/guests.json', 'DELETE'] as const
}

export function getDeleteKV1GuestsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['guests.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['guests.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['guests.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1)['guests.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKV1GuestsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['guests.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKV1GuestsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['guests.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['guests.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['guests.json']['delete']>[0]
          options?: Parameters<(typeof client.k.v1)['guests.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKV1GuestsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutKV1PluginJsonMutationKey() {
  return ['k', '/k/v1/plugin.json', 'PUT'] as const
}

export function getPutKV1PluginJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['plugin.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1)['plugin.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PluginJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['plugin.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PluginJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['plugin.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1)['plugin.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PluginJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKV1PluginJsonMutationKey() {
  return ['k', '/k/v1/plugin.json', 'POST'] as const
}

export function getPostKV1PluginJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['plugin.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['plugin.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1PluginJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['plugin.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1PluginJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['plugin.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1)['plugin.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1PluginJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKV1PluginJsonMutationKey() {
  return ['k', '/k/v1/plugin.json', 'DELETE'] as const
}

export function getDeleteKV1PluginJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['plugin.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1)['plugin.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKV1PluginJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['plugin.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKV1PluginJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['plugin.json']['delete']>[0]
          options?: Parameters<(typeof client.k.v1)['plugin.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKV1PluginJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1PluginAppsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.plugin)['apps.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/plugin/apps.json', keyArgs] as const
}

export function getKV1PluginAppsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.plugin)['apps.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PluginAppsJsonQueryKey>
  >({
    queryKey: getKV1PluginAppsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.plugin['apps.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PluginAppsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PluginAppsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.plugin)['apps.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1PluginAppsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PluginAppsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PluginAppsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.plugin)['apps.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1PluginAppsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1PluginsJsonQueryKey(
  options?: Parameters<(typeof client.k.v1)['plugins.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/plugins.json', keyArgs] as const
}

export function getKV1PluginsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.k.v1)['plugins.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PluginsJsonQueryKey>
  >({
    queryKey: getKV1PluginsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1['plugins.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PluginsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PluginsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.k.v1)['plugins.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKV1PluginsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PluginsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PluginsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.k.v1)['plugins.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKV1PluginsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1PluginsRequiredJsonQueryKey(
  options?: Parameters<(typeof client.k.v1.plugins)['required.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/plugins/required.json', keyArgs] as const
}

export function getKV1PluginsRequiredJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.k.v1.plugins)['required.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PluginsRequiredJsonQueryKey>
  >({
    queryKey: getKV1PluginsRequiredJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.plugins['required.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PluginsRequiredJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PluginsRequiredJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.k.v1.plugins)['required.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKV1PluginsRequiredJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PluginsRequiredJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PluginsRequiredJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.k.v1.plugins)['required.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKV1PluginsRequiredJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKV1PreviewAppJsonMutationKey() {
  return ['k', '/k/v1/preview/app.json', 'POST'] as const
}

export function getPostKV1PreviewAppJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview)['app.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview)['app.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview)['app.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.preview)['app.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1PreviewAppJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview['app.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1PreviewAppJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview)['app.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview)['app.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview)['app.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1.preview)['app.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1PreviewAppJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1PreviewAppAclJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app)['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/acl.json', keyArgs] as const
}

export function getKV1PreviewAppAclJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app)['acl.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppAclJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppAclJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app['acl.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppAclJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1PreviewAppAclJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppAclJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1PreviewAppAclJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1PreviewAppAclJsonMutationKey() {
  return ['k', '/k/v1/preview/app/acl.json', 'PUT'] as const
}

export function getPutKV1PreviewAppAclJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['acl.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['acl.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewAppAclJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app['acl.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewAppAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app)['acl.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app)['acl.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewAppAclJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1PreviewAppActionsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app)['actions.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/actions.json', keyArgs] as const
}

export function getKV1PreviewAppActionsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app)['actions.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppActionsJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppActionsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app['actions.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppActionsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppActionsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['actions.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1PreviewAppActionsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppActionsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppActionsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['actions.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1PreviewAppActionsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1PreviewAppActionsJsonMutationKey() {
  return ['k', '/k/v1/preview/app/actions.json', 'PUT'] as const
}

export function getPutKV1PreviewAppActionsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['actions.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['actions.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewAppActionsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app['actions.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewAppActionsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app)['actions.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app)['actions.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewAppActionsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1PreviewAppAdminNotesJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/adminNotes.json', keyArgs] as const
}

export function getKV1PreviewAppAdminNotesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppAdminNotesJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppAdminNotesJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app['adminNotes.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppAdminNotesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppAdminNotesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKV1PreviewAppAdminNotesJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppAdminNotesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppAdminNotesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKV1PreviewAppAdminNotesJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKV1PreviewAppAdminNotesJsonMutationKey() {
  return ['k', '/k/v1/preview/app/adminNotes.json', 'PUT'] as const
}

export function getPutKV1PreviewAppAdminNotesJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewAppAdminNotesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app['adminNotes.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewAppAdminNotesJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewAppAdminNotesJsonMutationOptions<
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

export function getKV1PreviewAppCustomizeJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app)['customize.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/customize.json', keyArgs] as const
}

export function getKV1PreviewAppCustomizeJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app)['customize.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppCustomizeJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppCustomizeJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app['customize.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppCustomizeJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppCustomizeJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['customize.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1PreviewAppCustomizeJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppCustomizeJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppCustomizeJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['customize.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1PreviewAppCustomizeJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1PreviewAppCustomizeJsonMutationKey() {
  return ['k', '/k/v1/preview/app/customize.json', 'PUT'] as const
}

export function getPutKV1PreviewAppCustomizeJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['customize.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['customize.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewAppCustomizeJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app['customize.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewAppCustomizeJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app)['customize.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app)['customize.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewAppCustomizeJsonMutationOptions<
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

export function getKV1PreviewAppDeployJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/deploy.json', keyArgs] as const
}

export function getKV1PreviewAppDeployJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppDeployJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppDeployJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app['deploy.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppDeployJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppDeployJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1PreviewAppDeployJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppDeployJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppDeployJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1PreviewAppDeployJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKV1PreviewAppDeployJsonMutationKey() {
  return ['k', '/k/v1/preview/app/deploy.json', 'POST'] as const
}

export function getPostKV1PreviewAppDeployJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1PreviewAppDeployJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app['deploy.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1PreviewAppDeployJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1PreviewAppDeployJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1PreviewAppFormFieldsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/form/fields.json', keyArgs] as const
}

export function getKV1PreviewAppFormFieldsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppFormFieldsJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppFormFieldsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app.form['fields.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppFormFieldsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppFormFieldsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKV1PreviewAppFormFieldsJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppFormFieldsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppFormFieldsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKV1PreviewAppFormFieldsJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKV1PreviewAppFormFieldsJsonMutationKey() {
  return ['k', '/k/v1/preview/app/form/fields.json', 'PUT'] as const
}

export function getPutKV1PreviewAppFormFieldsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewAppFormFieldsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app.form['fields.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewAppFormFieldsJsonMutationOptions<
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

export function getPostKV1PreviewAppFormFieldsJsonMutationKey() {
  return ['k', '/k/v1/preview/app/form/fields.json', 'POST'] as const
}

export function getPostKV1PreviewAppFormFieldsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1PreviewAppFormFieldsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app.form['fields.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1PreviewAppFormFieldsJsonMutationOptions<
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

export function getDeleteKV1PreviewAppFormFieldsJsonMutationKey() {
  return ['k', '/k/v1/preview/app/form/fields.json', 'DELETE'] as const
}

export function getDeleteKV1PreviewAppFormFieldsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKV1PreviewAppFormFieldsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app.form['fields.json'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKV1PreviewAppFormFieldsJsonMutationOptions<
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

export function getKV1PreviewAppFormLayoutJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/form/layout.json', keyArgs] as const
}

export function getKV1PreviewAppFormLayoutJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppFormLayoutJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppFormLayoutJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app.form['layout.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppFormLayoutJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppFormLayoutJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKV1PreviewAppFormLayoutJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppFormLayoutJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppFormLayoutJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKV1PreviewAppFormLayoutJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKV1PreviewAppFormLayoutJsonMutationKey() {
  return ['k', '/k/v1/preview/app/form/layout.json', 'PUT'] as const
}

export function getPutKV1PreviewAppFormLayoutJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewAppFormLayoutJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app.form['layout.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewAppFormLayoutJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewAppFormLayoutJsonMutationOptions<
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

export function getKV1PreviewAppNotificationsGeneralJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/notifications/general.json', keyArgs] as const
}

export function getKV1PreviewAppNotificationsGeneralJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppNotificationsGeneralJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppNotificationsGeneralJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app.notifications['general.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppNotificationsGeneralJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppNotificationsGeneralJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKV1PreviewAppNotificationsGeneralJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppNotificationsGeneralJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppNotificationsGeneralJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKV1PreviewAppNotificationsGeneralJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKV1PreviewAppNotificationsGeneralJsonMutationKey() {
  return ['k', '/k/v1/preview/app/notifications/general.json', 'PUT'] as const
}

export function getPutKV1PreviewAppNotificationsGeneralJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app.notifications)['general.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app.notifications)['general.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewAppNotificationsGeneralJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app.notifications['general.json'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewAppNotificationsGeneralJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app.notifications)['general.json']['put']>[0]
          options?: Parameters<
            (typeof client.k.v1.preview.app.notifications)['general.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewAppNotificationsGeneralJsonMutationOptions<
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

export function getKV1PreviewAppNotificationsPerRecordJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/notifications/perRecord.json', keyArgs] as const
}

export function getKV1PreviewAppNotificationsPerRecordJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppNotificationsPerRecordJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppNotificationsPerRecordJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app.notifications['perRecord.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppNotificationsPerRecordJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppNotificationsPerRecordJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKV1PreviewAppNotificationsPerRecordJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppNotificationsPerRecordJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppNotificationsPerRecordJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKV1PreviewAppNotificationsPerRecordJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKV1PreviewAppNotificationsPerRecordJsonMutationKey() {
  return ['k', '/k/v1/preview/app/notifications/perRecord.json', 'PUT'] as const
}

export function getPutKV1PreviewAppNotificationsPerRecordJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']>[0]
      options?: Parameters<
        (typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewAppNotificationsPerRecordJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app.notifications['perRecord.json'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewAppNotificationsPerRecordJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']
          >[0]
          options?: Parameters<
            (typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewAppNotificationsPerRecordJsonMutationOptions<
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

export function getKV1PreviewAppNotificationsReminderJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/notifications/reminder.json', keyArgs] as const
}

export function getKV1PreviewAppNotificationsReminderJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppNotificationsReminderJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppNotificationsReminderJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app.notifications['reminder.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppNotificationsReminderJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppNotificationsReminderJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getKV1PreviewAppNotificationsReminderJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppNotificationsReminderJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppNotificationsReminderJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getKV1PreviewAppNotificationsReminderJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKV1PreviewAppNotificationsReminderJsonMutationKey() {
  return ['k', '/k/v1/preview/app/notifications/reminder.json', 'PUT'] as const
}

export function getPutKV1PreviewAppNotificationsReminderJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app.notifications)['reminder.json']['put']>[0]
      options?: Parameters<
        (typeof client.k.v1.preview.app.notifications)['reminder.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewAppNotificationsReminderJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app.notifications['reminder.json'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewAppNotificationsReminderJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.k.v1.preview.app.notifications)['reminder.json']['put']
          >[0]
          options?: Parameters<
            (typeof client.k.v1.preview.app.notifications)['reminder.json']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewAppNotificationsReminderJsonMutationOptions<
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

export function getKV1PreviewAppPluginsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/plugins.json', keyArgs] as const
}

export function getKV1PreviewAppPluginsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppPluginsJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppPluginsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app['plugins.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppPluginsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppPluginsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1PreviewAppPluginsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppPluginsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppPluginsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1PreviewAppPluginsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKV1PreviewAppPluginsJsonMutationKey() {
  return ['k', '/k/v1/preview/app/plugins.json', 'POST'] as const
}

export function getPostKV1PreviewAppPluginsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1PreviewAppPluginsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app['plugins.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1PreviewAppPluginsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1PreviewAppPluginsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1PreviewAppReportsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app)['reports.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/reports.json', keyArgs] as const
}

export function getKV1PreviewAppReportsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app)['reports.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppReportsJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppReportsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app['reports.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppReportsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppReportsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['reports.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1PreviewAppReportsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppReportsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppReportsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['reports.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1PreviewAppReportsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1PreviewAppReportsJsonMutationKey() {
  return ['k', '/k/v1/preview/app/reports.json', 'PUT'] as const
}

export function getPutKV1PreviewAppReportsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['reports.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['reports.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewAppReportsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app['reports.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewAppReportsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app)['reports.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app)['reports.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewAppReportsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1PreviewAppSettingsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app)['settings.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/settings.json', keyArgs] as const
}

export function getKV1PreviewAppSettingsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app)['settings.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppSettingsJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppSettingsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app['settings.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppSettingsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppSettingsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['settings.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1PreviewAppSettingsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppSettingsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppSettingsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['settings.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1PreviewAppSettingsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1PreviewAppSettingsJsonMutationKey() {
  return ['k', '/k/v1/preview/app/settings.json', 'PUT'] as const
}

export function getPutKV1PreviewAppSettingsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['settings.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['settings.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewAppSettingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app['settings.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewAppSettingsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app)['settings.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app)['settings.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewAppSettingsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1PreviewAppStatusJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app)['status.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/status.json', keyArgs] as const
}

export function getKV1PreviewAppStatusJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app)['status.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppStatusJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppStatusJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app['status.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppStatusJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppStatusJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['status.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1PreviewAppStatusJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppStatusJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppStatusJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['status.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1PreviewAppStatusJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1PreviewAppStatusJsonMutationKey() {
  return ['k', '/k/v1/preview/app/status.json', 'PUT'] as const
}

export function getPutKV1PreviewAppStatusJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['status.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['status.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewAppStatusJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app['status.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewAppStatusJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app)['status.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app)['status.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewAppStatusJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1PreviewAppViewsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.app)['views.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/views.json', keyArgs] as const
}

export function getKV1PreviewAppViewsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.app)['views.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewAppViewsJsonQueryKey>
  >({
    queryKey: getKV1PreviewAppViewsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.app['views.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewAppViewsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppViewsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['views.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1PreviewAppViewsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PreviewAppViewsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewAppViewsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.app)['views.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1PreviewAppViewsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1PreviewAppViewsJsonMutationKey() {
  return ['k', '/k/v1/preview/app/views.json', 'PUT'] as const
}

export function getPutKV1PreviewAppViewsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['views.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['views.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewAppViewsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.app['views.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewAppViewsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.app)['views.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.preview.app)['views.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewAppViewsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1PreviewFieldAclJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.field)['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/field/acl.json', keyArgs] as const
}

export function getKV1PreviewFieldAclJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.field)['acl.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewFieldAclJsonQueryKey>
  >({
    queryKey: getKV1PreviewFieldAclJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.field['acl.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewFieldAclJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewFieldAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.field)['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1PreviewFieldAclJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PreviewFieldAclJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewFieldAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.field)['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1PreviewFieldAclJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1PreviewFieldAclJsonMutationKey() {
  return ['k', '/k/v1/preview/field/acl.json', 'PUT'] as const
}

export function getPutKV1PreviewFieldAclJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.field)['acl.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.field)['acl.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewFieldAclJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.field['acl.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewFieldAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.field)['acl.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.preview.field)['acl.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewFieldAclJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1PreviewFormJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview)['form.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/form.json', keyArgs] as const
}

export function getKV1PreviewFormJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview)['form.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewFormJsonQueryKey>
  >({
    queryKey: getKV1PreviewFormJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview['form.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewFormJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewFormJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview)['form.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1PreviewFormJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PreviewFormJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewFormJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview)['form.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1PreviewFormJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1PreviewRecordAclJsonQueryKey(
  options: Parameters<(typeof client.k.v1.preview.record)['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/record/acl.json', keyArgs] as const
}

export function getKV1PreviewRecordAclJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.preview.record)['acl.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1PreviewRecordAclJsonQueryKey>
  >({
    queryKey: getKV1PreviewRecordAclJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.preview.record['acl.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1PreviewRecordAclJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewRecordAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.record)['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1PreviewRecordAclJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1PreviewRecordAclJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1PreviewRecordAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.preview.record)['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1PreviewRecordAclJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1PreviewRecordAclJsonMutationKey() {
  return ['k', '/k/v1/preview/record/acl.json', 'PUT'] as const
}

export function getPutKV1PreviewRecordAclJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.preview.record)['acl.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.record)['acl.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1PreviewRecordAclJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.preview.record['acl.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1PreviewRecordAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.preview.record)['acl.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.preview.record)['acl.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1PreviewRecordAclJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1RecordJsonQueryKey(
  options: Parameters<(typeof client.k.v1)['record.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/record.json', keyArgs] as const
}

export function getKV1RecordJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client.k.v1)['record.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1RecordJsonQueryKey>
  >({
    queryKey: getKV1RecordJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1['record.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1RecordJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1RecordJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1)['record.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1RecordJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1RecordJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1RecordJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1)['record.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1RecordJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1RecordJsonMutationKey() {
  return ['k', '/k/v1/record.json', 'PUT'] as const
}

export function getPutKV1RecordJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['record.json']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['record.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['record.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1)['record.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1RecordJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['record.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1RecordJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['record.json']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['record.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['record.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1)['record.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1RecordJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKV1RecordJsonMutationKey() {
  return ['k', '/k/v1/record.json', 'POST'] as const
}

export function getPostKV1RecordJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['record.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['record.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['record.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['record.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1RecordJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['record.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1RecordJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['record.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['record.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['record.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1)['record.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1RecordJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1RecordAclJsonQueryKey(
  options: Parameters<(typeof client.k.v1.record)['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/record/acl.json', keyArgs] as const
}

export function getKV1RecordAclJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.record)['acl.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1RecordAclJsonQueryKey>
  >({
    queryKey: getKV1RecordAclJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.record['acl.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1RecordAclJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1RecordAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.record)['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1RecordAclJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1RecordAclJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1RecordAclJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.record)['acl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1RecordAclJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1RecordAclJsonMutationKey() {
  return ['k', '/k/v1/record/acl.json', 'PUT'] as const
}

export function getPutKV1RecordAclJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.record)['acl.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.record)['acl.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1RecordAclJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.record['acl.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1RecordAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.record)['acl.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.record)['acl.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1RecordAclJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutKV1RecordAssigneesJsonMutationKey() {
  return ['k', '/k/v1/record/assignees.json', 'PUT'] as const
}

export function getPutKV1RecordAssigneesJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['assignees.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['assignees.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.record)['assignees.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.record)['assignees.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1RecordAssigneesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.record['assignees.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1RecordAssigneesJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['assignees.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.record)['assignees.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.record)['assignees.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.record)['assignees.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1RecordAssigneesJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKV1RecordAsyncTokenJsonMutationKey() {
  return ['k', '/k/v1/record/async/token.json', 'POST'] as const
}

export function getPostKV1RecordAsyncTokenJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record.async)['token.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record.async)['token.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.record.async)['token.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.record.async)['token.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1RecordAsyncTokenJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.record.async['token.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1RecordAsyncTokenJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record.async)['token.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.record.async)['token.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.record.async)['token.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1.record.async)['token.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1RecordAsyncTokenJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKV1RecordCommentJsonMutationKey() {
  return ['k', '/k/v1/record/comment.json', 'POST'] as const
}

export function getPostKV1RecordCommentJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.record)['comment.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.record)['comment.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1RecordCommentJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.record['comment.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1RecordCommentJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.record)['comment.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1.record)['comment.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1RecordCommentJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKV1RecordCommentJsonMutationKey() {
  return ['k', '/k/v1/record/comment.json', 'DELETE'] as const
}

export function getDeleteKV1RecordCommentJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.record)['comment.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1.record)['comment.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKV1RecordCommentJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.record['comment.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKV1RecordCommentJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.record)['comment.json']['delete']>[0]
          options?: Parameters<(typeof client.k.v1.record)['comment.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKV1RecordCommentJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1RecordCommentsJsonQueryKey(
  options: Parameters<(typeof client.k.v1.record)['comments.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/record/comments.json', keyArgs] as const
}

export function getKV1RecordCommentsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.record)['comments.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1RecordCommentsJsonQueryKey>
  >({
    queryKey: getKV1RecordCommentsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.record['comments.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1RecordCommentsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1RecordCommentsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.record)['comments.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1RecordCommentsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1RecordCommentsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1RecordCommentsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.record)['comments.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1RecordCommentsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1RecordStatusJsonMutationKey() {
  return ['k', '/k/v1/record/status.json', 'PUT'] as const
}

export function getPutKV1RecordStatusJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['status.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['status.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.record)['status.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.record)['status.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1RecordStatusJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.record['status.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1RecordStatusJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['status.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.record)['status.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.record)['status.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.record)['status.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1RecordStatusJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1RecordsJsonQueryKey(
  options: Parameters<(typeof client.k.v1)['records.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/records.json', keyArgs] as const
}

export function getKV1RecordsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client.k.v1)['records.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1RecordsJsonQueryKey>
  >({
    queryKey: getKV1RecordsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1['records.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1RecordsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1RecordsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1)['records.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1RecordsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1RecordsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1RecordsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1)['records.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1RecordsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1RecordsJsonMutationKey() {
  return ['k', '/k/v1/records.json', 'PUT'] as const
}

export function getPutKV1RecordsJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['records.json']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['records.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['records.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1)['records.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1RecordsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['records.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1RecordsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['records.json']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['records.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['records.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1)['records.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1RecordsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKV1RecordsJsonMutationKey() {
  return ['k', '/k/v1/records.json', 'POST'] as const
}

export function getPostKV1RecordsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['records.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['records.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['records.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['records.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1RecordsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['records.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1RecordsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['records.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['records.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['records.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1)['records.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1RecordsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKV1RecordsJsonMutationKey() {
  return ['k', '/k/v1/records.json', 'DELETE'] as const
}

export function getDeleteKV1RecordsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['records.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['records.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['records.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1)['records.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKV1RecordsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['records.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKV1RecordsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['records.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['records.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['records.json']['delete']>[0]
          options?: Parameters<(typeof client.k.v1)['records.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKV1RecordsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1RecordsAclEvaluateJsonQueryKey(
  options: Parameters<(typeof client.k.v1.records.acl)['evaluate.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/records/acl/evaluate.json', keyArgs] as const
}

export function getKV1RecordsAclEvaluateJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.records.acl)['evaluate.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1RecordsAclEvaluateJsonQueryKey>
  >({
    queryKey: getKV1RecordsAclEvaluateJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.records.acl['evaluate.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1RecordsAclEvaluateJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1RecordsAclEvaluateJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.records.acl)['evaluate.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1RecordsAclEvaluateJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1RecordsAclEvaluateJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1RecordsAclEvaluateJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.records.acl)['evaluate.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1RecordsAclEvaluateJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKV1RecordsCursorJsonQueryKey(
  options: Parameters<(typeof client.k.v1.records)['cursor.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/records/cursor.json', keyArgs] as const
}

export function getKV1RecordsCursorJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.records)['cursor.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1RecordsCursorJsonQueryKey>
  >({
    queryKey: getKV1RecordsCursorJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.records['cursor.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1RecordsCursorJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1RecordsCursorJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.records)['cursor.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1RecordsCursorJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1RecordsCursorJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1RecordsCursorJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.records)['cursor.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1RecordsCursorJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKV1RecordsCursorJsonMutationKey() {
  return ['k', '/k/v1/records/cursor.json', 'POST'] as const
}

export function getPostKV1RecordsCursorJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.records)['cursor.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.records)['cursor.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1RecordsCursorJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.records['cursor.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1RecordsCursorJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.records)['cursor.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1.records)['cursor.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1RecordsCursorJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKV1RecordsCursorJsonMutationKey() {
  return ['k', '/k/v1/records/cursor.json', 'DELETE'] as const
}

export function getDeleteKV1RecordsCursorJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.records)['cursor.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1.records)['cursor.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKV1RecordsCursorJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.records['cursor.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKV1RecordsCursorJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.records)['cursor.json']['delete']>[0]
          options?: Parameters<(typeof client.k.v1.records)['cursor.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKV1RecordsCursorJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutKV1RecordsStatusJsonMutationKey() {
  return ['k', '/k/v1/records/status.json', 'PUT'] as const
}

export function getPutKV1RecordsStatusJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['status.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.records)['status.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.records)['status.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.records)['status.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1RecordsStatusJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.records['status.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1RecordsStatusJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['status.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.records)['status.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.records)['status.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.records)['status.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1RecordsStatusJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKV1SearchJsonMutationKey() {
  return ['k', '/k/v1/search.json', 'POST'] as const
}

export function getPostKV1SearchJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['search.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['search.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['search.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['search.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1SearchJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['search.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1SearchJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['search.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['search.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['search.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1)['search.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1SearchJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1SpaceJsonQueryKey(
  options: Parameters<(typeof client.k.v1)['space.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/space.json', keyArgs] as const
}

export function getKV1SpaceJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client.k.v1)['space.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1SpaceJsonQueryKey>
  >({
    queryKey: getKV1SpaceJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1['space.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1SpaceJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1SpaceJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1)['space.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1SpaceJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1SpaceJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1SpaceJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1)['space.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1SpaceJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1SpaceJsonMutationKey() {
  return ['k', '/k/v1/space.json', 'PUT'] as const
}

export function getPutKV1SpaceJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['space.json']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['space.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['space.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1)['space.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1SpaceJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['space.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1SpaceJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['space.json']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['space.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['space.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1)['space.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1SpaceJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKV1SpaceJsonMutationKey() {
  return ['k', '/k/v1/space.json', 'DELETE'] as const
}

export function getDeleteKV1SpaceJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['space.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['space.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1)['space.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1)['space.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKV1SpaceJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1['space.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKV1SpaceJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['space.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1)['space.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1)['space.json']['delete']>[0]
          options?: Parameters<(typeof client.k.v1)['space.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKV1SpaceJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutKV1SpaceBodyJsonMutationKey() {
  return ['k', '/k/v1/space/body.json', 'PUT'] as const
}

export function getPutKV1SpaceBodyJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['body.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.space)['body.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.space)['body.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.space)['body.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1SpaceBodyJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.space['body.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1SpaceBodyJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['body.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.space)['body.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.space)['body.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.space)['body.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1SpaceBodyJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKV1SpaceMembersJsonQueryKey(
  options: Parameters<(typeof client.k.v1.space)['members.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/space/members.json', keyArgs] as const
}

export function getKV1SpaceMembersJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.k.v1.space)['members.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1SpaceMembersJsonQueryKey>
  >({
    queryKey: getKV1SpaceMembersJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.space['members.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1SpaceMembersJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1SpaceMembersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.space)['members.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKV1SpaceMembersJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1SpaceMembersJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1SpaceMembersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.k.v1.space)['members.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKV1SpaceMembersJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKV1SpaceMembersJsonMutationKey() {
  return ['k', '/k/v1/space/members.json', 'PUT'] as const
}

export function getPutKV1SpaceMembersJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.space)['members.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.space)['members.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1SpaceMembersJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.space['members.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1SpaceMembersJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.space)['members.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.space)['members.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1SpaceMembersJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutKV1SpaceThreadJsonMutationKey() {
  return ['k', '/k/v1/space/thread.json', 'PUT'] as const
}

export function getPutKV1SpaceThreadJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.space)['thread.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.space)['thread.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKV1SpaceThreadJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.space['thread.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKV1SpaceThreadJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.space)['thread.json']['put']>[0]
          options?: Parameters<(typeof client.k.v1.space)['thread.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKV1SpaceThreadJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKV1SpaceThreadJsonMutationKey() {
  return ['k', '/k/v1/space/thread.json', 'POST'] as const
}

export function getPostKV1SpaceThreadJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.space)['thread.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.space)['thread.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1SpaceThreadJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.space['thread.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1SpaceThreadJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.space)['thread.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1.space)['thread.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1SpaceThreadJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKV1SpaceThreadCommentJsonMutationKey() {
  return ['k', '/k/v1/space/thread/comment.json', 'POST'] as const
}

export function getPostKV1SpaceThreadCommentJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space.thread)['comment.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.space.thread)['comment.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.space.thread)['comment.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.space.thread)['comment.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1SpaceThreadCommentJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.space.thread['comment.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1SpaceThreadCommentJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space.thread)['comment.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.space.thread)['comment.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.space.thread)['comment.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1.space.thread)['comment.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1SpaceThreadCommentJsonMutationOptions<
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

export function getKV1SpacesStatisticsJsonQueryKey(
  options?: Parameters<(typeof client.k.v1.spaces)['statistics.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/spaces/statistics.json', keyArgs] as const
}

export function getKV1SpacesStatisticsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.k.v1.spaces)['statistics.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKV1SpacesStatisticsJsonQueryKey>
  >({
    queryKey: getKV1SpacesStatisticsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.k.v1.spaces['statistics.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKV1SpacesStatisticsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1SpacesStatisticsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.k.v1.spaces)['statistics.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKV1SpacesStatisticsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKV1SpacesStatisticsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKV1SpacesStatisticsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.k.v1.spaces)['statistics.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKV1SpacesStatisticsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKV1TemplateSpaceJsonMutationKey() {
  return ['k', '/k/v1/template/space.json', 'POST'] as const
}

export function getPostKV1TemplateSpaceJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.template)['space.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.template)['space.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.k.v1.template)['space.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.template)['space.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKV1TemplateSpaceJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.k.v1.template['space.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKV1TemplateSpaceJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.template)['space.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.k.v1.template)['space.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.k.v1.template)['space.json']['post']>[0]
          options?: Parameters<(typeof client.k.v1.template)['space.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKV1TemplateSpaceJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
