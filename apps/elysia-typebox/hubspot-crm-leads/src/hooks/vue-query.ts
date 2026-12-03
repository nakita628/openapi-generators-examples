import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmObjects202609LeadsQueryKey(
  options?: Parameters<(typeof client.crm.objects)['2026-09']['leads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/objects/2026-09/leads', keyArgs] as const
}

export function getCrmObjects202609LeadsQueryOptions(
  options?: Parameters<(typeof client.crm.objects)['2026-09']['leads']['get']>[0],
) {
  return {
    queryKey: getCrmObjects202609LeadsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.objects['2026-09'].leads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmObjects202609Leads<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmObjects202609LeadsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.objects)['2026-09']['leads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmObjects202609LeadsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.objects['2026-09'].leads.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCrmObjects202609LeadsMutationKey() {
  return ['crm', '/crm/objects/2026-09/leads', 'POST'] as const
}

export function getPostCrmObjects202609LeadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['leads']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['leads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609LeadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].leads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609Leads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.crm.objects)['2026-09']['leads']['post']>[0]
            options?: Parameters<(typeof client.crm.objects)['2026-09']['leads']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmObjects202609LeadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCrmObjects202609LeadsBatchArchiveMutationKey() {
  return ['crm', '/crm/objects/2026-09/leads/batch/archive', 'POST'] as const
}

export function getPostCrmObjects202609LeadsBatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['leads']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['leads']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609LeadsBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].leads.batch.archive.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609LeadsBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['leads']['batch']['archive']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['batch']['archive']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmObjects202609LeadsBatchArchiveMutationOptions<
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

export function getPostCrmObjects202609LeadsBatchCreateMutationKey() {
  return ['crm', '/crm/objects/2026-09/leads/batch/create', 'POST'] as const
}

export function getPostCrmObjects202609LeadsBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['leads']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['leads']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609LeadsBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].leads.batch.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609LeadsBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['create']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['batch']['create']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmObjects202609LeadsBatchCreateMutationOptions<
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

export function getPostCrmObjects202609LeadsBatchReadMutationKey() {
  return ['crm', '/crm/objects/2026-09/leads/batch/read', 'POST'] as const
}

export function getPostCrmObjects202609LeadsBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['leads']['batch']['read']['post']>[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['leads']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609LeadsBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].leads.batch.read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609LeadsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['read']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['batch']['read']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmObjects202609LeadsBatchReadMutationOptions<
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

export function getPostCrmObjects202609LeadsBatchUpdateMutationKey() {
  return ['crm', '/crm/objects/2026-09/leads/batch/update', 'POST'] as const
}

export function getPostCrmObjects202609LeadsBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['leads']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['leads']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609LeadsBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].leads.batch.update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609LeadsBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['update']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['batch']['update']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmObjects202609LeadsBatchUpdateMutationOptions<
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

export function getPostCrmObjects202609LeadsBatchUpsertMutationKey() {
  return ['crm', '/crm/objects/2026-09/leads/batch/upsert', 'POST'] as const
}

export function getPostCrmObjects202609LeadsBatchUpsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['upsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['upsert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['leads']['batch']['upsert']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['leads']['batch']['upsert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609LeadsBatchUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].leads.batch.upsert.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609LeadsBatchUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['upsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.objects)['2026-09']['leads']['batch']['upsert']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['batch']['upsert']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['batch']['upsert']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmObjects202609LeadsBatchUpsertMutationOptions<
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

export function getPostCrmObjects202609LeadsGdprDeleteMutationKey() {
  return ['crm', '/crm/objects/2026-09/leads/gdpr-delete', 'POST'] as const
}

export function getPostCrmObjects202609LeadsGdprDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['leads']['gdpr-delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['gdpr-delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['leads']['gdpr-delete']['post']>[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['leads']['gdpr-delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609LeadsGdprDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].leads['gdpr-delete'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609LeadsGdprDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['leads']['gdpr-delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.objects)['2026-09']['leads']['gdpr-delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['gdpr-delete']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['gdpr-delete']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmObjects202609LeadsGdprDeleteMutationOptions<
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

export function getPostCrmObjects202609LeadsMergeMutationKey() {
  return ['crm', '/crm/objects/2026-09/leads/merge', 'POST'] as const
}

export function getPostCrmObjects202609LeadsMergeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['leads']['merge']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['leads']['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609LeadsMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].leads.merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609LeadsMerge<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['merge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.crm.objects)['2026-09']['leads']['merge']['post']>[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['merge']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmObjects202609LeadsMergeMutationOptions<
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

export function getPostCrmObjects202609LeadsSearchMutationKey() {
  return ['crm', '/crm/objects/2026-09/leads/search', 'POST'] as const
}

export function getPostCrmObjects202609LeadsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['leads']['search']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['leads']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609LeadsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].leads.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjects202609LeadsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['leads']['search']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.crm.objects)['2026-09']['leads']['search']['post']>[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['leads']['search']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmObjects202609LeadsSearchMutationOptions<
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

export function getCrmObjects202609LeadsLeadsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']['leads']>[0]>,
  options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/objects/2026-09/leads/{leadsId}', toValue(params), keyArgs] as const
}

export function getCrmObjects202609LeadsLeadsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']['leads']>[0]>,
  options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmObjects202609LeadsLeadsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.objects['2026-09']
        .leads(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmObjects202609LeadsLeadsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']['leads']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmObjects202609LeadsLeadsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmObjects202609LeadsLeadsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.objects['2026-09']
          .leads(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCrmObjects202609LeadsLeadsIdMutationKey() {
  return ['crm', '/crm/objects/2026-09/leads/{leadsId}', 'DELETE'] as const
}

export function getDeleteCrmObjects202609LeadsLeadsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']['leads']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmObjects202609LeadsLeadsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .leads(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmObjects202609LeadsLeadsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']['leads']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCrmObjects202609LeadsLeadsIdMutationOptions<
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

export function getPatchCrmObjects202609LeadsLeadsIdMutationKey() {
  return ['crm', '/crm/objects/2026-09/leads/{leadsId}', 'PATCH'] as const
}

export function getPatchCrmObjects202609LeadsLeadsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']['leads']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmObjects202609LeadsLeadsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .leads(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmObjects202609LeadsLeadsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']['leads']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCrmObjects202609LeadsLeadsIdMutationOptions<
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

export function getCrmObjects202609LeadsLeadsIdAssociationsToObjectTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']['leads']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['associations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['associations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/objects/2026-09/leads/{leadsId}/associations/{toObjectType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCrmObjects202609LeadsLeadsIdAssociationsToObjectTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']['leads']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['associations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['associations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmObjects202609LeadsLeadsIdAssociationsToObjectTypeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.objects['2026-09']
        .leads(toValue(params))
        .associations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmObjects202609LeadsLeadsIdAssociationsToObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['associations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['associations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']['leads']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['associations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['associations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['associations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmObjects202609LeadsLeadsIdAssociationsToObjectTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['leads']>['associations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmObjects202609LeadsLeadsIdAssociationsToObjectTypeQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.objects['2026-09']
          .leads(toValue(params))
          .associations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
      >
    >[0]
  >,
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
      const { data, error } = await client.crm.objects['2026-09'](toValue(params))(toValue(params2))
        .associations.default(toValue(params3))(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
      >
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
    >[0]
  >,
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
      const { data, error } = await client.crm.objects['2026-09'](toValue(params))(toValue(params2))
        .associations(toValue(params3))(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
    >[0]
  >,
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
      const { data, error } = await client.crm.objects['2026-09'](toValue(params))(toValue(params2))
        .associations(toValue(params3))(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.objects)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
