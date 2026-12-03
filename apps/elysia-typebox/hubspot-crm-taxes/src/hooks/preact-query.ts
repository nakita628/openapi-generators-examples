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

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmObjects202609TaxesQueryKey(
  options?: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/objects/2026-09/taxes', keyArgs] as const
}

export function getCrmObjects202609TaxesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjects202609TaxesQueryKey>
  >({
    queryKey: getCrmObjects202609TaxesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.objects['2026-09'].taxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmObjects202609Taxes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjects202609TaxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmObjects202609TaxesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmObjects202609Taxes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjects202609TaxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmObjects202609TaxesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmObjects202609TaxesMutationKey() {
  return ['crm', '/crm/objects/2026-09/taxes', 'POST'] as const
}

export function getPostCrmObjects202609TaxesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TaxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].taxes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609Taxes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['post']>[0]
          options?: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmObjects202609TaxesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCrmObjects202609TaxesBatchArchiveMutationKey() {
  return ['crm', '/crm/objects/2026-09/taxes/batch/archive', 'POST'] as const
}

export function getPostCrmObjects202609TaxesBatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['taxes']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['taxes']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TaxesBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].taxes.batch.archive.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609TaxesBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['archive']['post']>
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
            ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['archive']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.crm.objects)['2026-09']['taxes']['batch']['archive']['post']
          >[0]
          options?: Parameters<
            (typeof client.crm.objects)['2026-09']['taxes']['batch']['archive']['post']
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
  const mutationDefaults = getPostCrmObjects202609TaxesBatchArchiveMutationOptions<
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

export function getPostCrmObjects202609TaxesBatchCreateMutationKey() {
  return ['crm', '/crm/objects/2026-09/taxes/batch/create', 'POST'] as const
}

export function getPostCrmObjects202609TaxesBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['taxes']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['taxes']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TaxesBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].taxes.batch.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609TaxesBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['create']['post']>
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
            ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['create']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.crm.objects)['2026-09']['taxes']['batch']['create']['post']
          >[0]
          options?: Parameters<
            (typeof client.crm.objects)['2026-09']['taxes']['batch']['create']['post']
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
  const mutationDefaults = getPostCrmObjects202609TaxesBatchCreateMutationOptions<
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

export function getPostCrmObjects202609TaxesBatchReadMutationKey() {
  return ['crm', '/crm/objects/2026-09/taxes/batch/read', 'POST'] as const
}

export function getPostCrmObjects202609TaxesBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['batch']['read']['post']>[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['taxes']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TaxesBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].taxes.batch.read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609TaxesBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['read']['post']>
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
            ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['read']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.crm.objects)['2026-09']['taxes']['batch']['read']['post']
          >[0]
          options?: Parameters<
            (typeof client.crm.objects)['2026-09']['taxes']['batch']['read']['post']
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
  const mutationDefaults = getPostCrmObjects202609TaxesBatchReadMutationOptions<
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

export function getPostCrmObjects202609TaxesBatchUpdateMutationKey() {
  return ['crm', '/crm/objects/2026-09/taxes/batch/update', 'POST'] as const
}

export function getPostCrmObjects202609TaxesBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['taxes']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['taxes']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TaxesBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].taxes.batch.update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609TaxesBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['update']['post']>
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
            ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['update']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.crm.objects)['2026-09']['taxes']['batch']['update']['post']
          >[0]
          options?: Parameters<
            (typeof client.crm.objects)['2026-09']['taxes']['batch']['update']['post']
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
  const mutationDefaults = getPostCrmObjects202609TaxesBatchUpdateMutationOptions<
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

export function getPostCrmObjects202609TaxesBatchUpsertMutationKey() {
  return ['crm', '/crm/objects/2026-09/taxes/batch/upsert', 'POST'] as const
}

export function getPostCrmObjects202609TaxesBatchUpsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['upsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['upsert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['taxes']['batch']['upsert']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['taxes']['batch']['upsert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TaxesBatchUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].taxes.batch.upsert.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609TaxesBatchUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['upsert']['post']>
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
            ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['batch']['upsert']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.crm.objects)['2026-09']['taxes']['batch']['upsert']['post']
          >[0]
          options?: Parameters<
            (typeof client.crm.objects)['2026-09']['taxes']['batch']['upsert']['post']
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
  const mutationDefaults = getPostCrmObjects202609TaxesBatchUpsertMutationOptions<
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

export function getPostCrmObjects202609TaxesGdprDeleteMutationKey() {
  return ['crm', '/crm/objects/2026-09/taxes/gdpr-delete', 'POST'] as const
}

export function getPostCrmObjects202609TaxesGdprDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['gdpr-delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['gdpr-delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['gdpr-delete']['post']>[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['taxes']['gdpr-delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TaxesGdprDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].taxes['gdpr-delete'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609TaxesGdprDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['gdpr-delete']['post']>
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
            ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['gdpr-delete']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.crm.objects)['2026-09']['taxes']['gdpr-delete']['post']
          >[0]
          options?: Parameters<
            (typeof client.crm.objects)['2026-09']['taxes']['gdpr-delete']['post']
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
  const mutationDefaults = getPostCrmObjects202609TaxesGdprDeleteMutationOptions<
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

export function getPostCrmObjects202609TaxesMergeMutationKey() {
  return ['crm', '/crm/objects/2026-09/taxes/merge', 'POST'] as const
}

export function getPostCrmObjects202609TaxesMergeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['merge']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TaxesMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].taxes.merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609TaxesMerge<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['merge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['merge']['post']>[0]
          options?: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['merge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmObjects202609TaxesMergeMutationOptions<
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

export function getPostCrmObjects202609TaxesSearchMutationKey() {
  return ['crm', '/crm/objects/2026-09/taxes/search', 'POST'] as const
}

export function getPostCrmObjects202609TaxesSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['search']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TaxesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].taxes.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609TaxesSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['search']['post']>[0]
          options?: Parameters<(typeof client.crm.objects)['2026-09']['taxes']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmObjects202609TaxesSearchMutationOptions<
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

export function getCrmObjects202609TaxesTaxIdQueryKey(
  params: Parameters<(typeof client.crm.objects)['2026-09']['taxes']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/objects/2026-09/taxes/{taxId}', params, keyArgs] as const
}

export function getCrmObjects202609TaxesTaxIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['taxes']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjects202609TaxesTaxIdQueryKey>
  >({
    queryKey: getCrmObjects202609TaxesTaxIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .taxes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmObjects202609TaxesTaxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['taxes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjects202609TaxesTaxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmObjects202609TaxesTaxIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmObjects202609TaxesTaxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['taxes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjects202609TaxesTaxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmObjects202609TaxesTaxIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCrmObjects202609TaxesTaxIdMutationKey() {
  return ['crm', '/crm/objects/2026-09/taxes/{taxId}', 'DELETE'] as const
}

export function getDeleteCrmObjects202609TaxesTaxIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.objects)['2026-09']['taxes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmObjects202609TaxesTaxIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .taxes(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmObjects202609TaxesTaxId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['taxes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['delete']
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
  const mutationDefaults = getDeleteCrmObjects202609TaxesTaxIdMutationOptions<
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

export function getPatchCrmObjects202609TaxesTaxIdMutationKey() {
  return ['crm', '/crm/objects/2026-09/taxes/{taxId}', 'PATCH'] as const
}

export function getPatchCrmObjects202609TaxesTaxIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.objects)['2026-09']['taxes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmObjects202609TaxesTaxIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].taxes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmObjects202609TaxesTaxId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['taxes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['patch']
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
  const mutationDefaults = getPatchCrmObjects202609TaxesTaxIdMutationOptions<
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

export function getCrmObjects202609TaxesTaxIdAssociationsToObjectTypeQueryKey(
  params: Parameters<(typeof client.crm.objects)['2026-09']['taxes']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/objects/2026-09/taxes/{taxId}/associations/{toObjectType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCrmObjects202609TaxesTaxIdAssociationsToObjectTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['taxes']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjects202609TaxesTaxIdAssociationsToObjectTypeQueryKey>
  >({
    queryKey: getCrmObjects202609TaxesTaxIdAssociationsToObjectTypeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .taxes(params)
        .associations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmObjects202609TaxesTaxIdAssociationsToObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['taxes']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjects202609TaxesTaxIdAssociationsToObjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmObjects202609TaxesTaxIdAssociationsToObjectTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmObjects202609TaxesTaxIdAssociationsToObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['taxes']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjects202609TaxesTaxIdAssociationsToObjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['taxes']>['associations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmObjects202609TaxesTaxIdAssociationsToObjectTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdMutationKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{fromObjectType}/{fromObjectId}/associations/default/{toObjectType}/{toObjectId}',
    'PUT',
  ] as const
}

export function getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.objects)['2026-09']>
            >['associations']['default']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.objects)['2026-09']>
              >['associations']['default']
            >
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.objects)['2026-09']>
            >['associations']['default']
          >
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.objects)['2026-09']>
            >['associations']['default']
          >
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'](params)(params2)
        .associations.default(params3)(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.objects)['2026-09']>
            >['associations']['default']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
    >
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client.crm.objects)['2026-09']>
                  >['associations']['default']
                >
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.objects)['2026-09']>
                >['associations']['default']
              >
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.objects)['2026-09']>
                >['associations']['default']
              >
            >['put']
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
    getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    'PUT',
  ] as const
}

export function getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'](params)(params2)
        .associations(params3)(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                >
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
              >
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
              >
            >['put']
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
    getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    'DELETE',
  ] as const
}

export function getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'](params)(params2)
        .associations(params3)(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                >
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
              >
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
              >
            >['delete']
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
    getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
