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

export function getCrmObjects202609CompaniesQueryKey(
  options?: Parameters<(typeof client.crm.objects)['2026-09']['companies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/objects/2026-09/companies', keyArgs] as const
}

export function getCrmObjects202609CompaniesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['companies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['companies']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.objects)['2026-09']['companies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['companies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjects202609CompaniesQueryKey>
  >({
    queryKey: getCrmObjects202609CompaniesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.objects['2026-09'].companies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCrmObjects202609Companies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['companies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['companies']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['companies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmObjects202609CompaniesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.objects)['2026-09']['companies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCrmObjects202609CompaniesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCrmObjects202609CompaniesMutationKey() {
  return ['crm', '/crm/objects/2026-09/companies', 'POST'] as const
}

export function getPostCrmObjects202609CompaniesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['companies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['companies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['companies']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['companies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609CompaniesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].companies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609Companies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['companies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['companies']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.crm.objects)['2026-09']['companies']['post']>[0]
            options?: Parameters<(typeof client.crm.objects)['2026-09']['companies']['post']>[1]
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
    const mutationDefaults = getPostCrmObjects202609CompaniesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609CompaniesBatchArchiveMutationKey() {
  return ['crm', '/crm/objects/2026-09/companies/batch/archive', 'POST'] as const
}

export function getPostCrmObjects202609CompaniesBatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['companies']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['companies']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609CompaniesBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].companies.batch.archive.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609CompaniesBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['companies']['batch']['archive']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['batch']['archive']['post']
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
    const mutationDefaults = getPostCrmObjects202609CompaniesBatchArchiveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609CompaniesBatchCreateMutationKey() {
  return ['crm', '/crm/objects/2026-09/companies/batch/create', 'POST'] as const
}

export function getPostCrmObjects202609CompaniesBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['companies']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['companies']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609CompaniesBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].companies.batch.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609CompaniesBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['companies']['batch']['create']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['batch']['create']['post']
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
    const mutationDefaults = getPostCrmObjects202609CompaniesBatchCreateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609CompaniesBatchReadMutationKey() {
  return ['crm', '/crm/objects/2026-09/companies/batch/read', 'POST'] as const
}

export function getPostCrmObjects202609CompaniesBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['read']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['companies']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['companies']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609CompaniesBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].companies.batch.read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609CompaniesBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['companies']['batch']['read']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['batch']['read']['post']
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
    const mutationDefaults = getPostCrmObjects202609CompaniesBatchReadMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609CompaniesBatchUpdateMutationKey() {
  return ['crm', '/crm/objects/2026-09/companies/batch/update', 'POST'] as const
}

export function getPostCrmObjects202609CompaniesBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['companies']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['companies']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609CompaniesBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].companies.batch.update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609CompaniesBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['companies']['batch']['update']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['batch']['update']['post']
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
    const mutationDefaults = getPostCrmObjects202609CompaniesBatchUpdateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609CompaniesBatchUpsertMutationKey() {
  return ['crm', '/crm/objects/2026-09/companies/batch/upsert', 'POST'] as const
}

export function getPostCrmObjects202609CompaniesBatchUpsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['upsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['upsert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['companies']['batch']['upsert']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['companies']['batch']['upsert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609CompaniesBatchUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].companies.batch.upsert.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609CompaniesBatchUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['batch']['upsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['companies']['batch']['upsert']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['batch']['upsert']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['batch']['upsert']['post']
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
    const mutationDefaults = getPostCrmObjects202609CompaniesBatchUpsertMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609CompaniesGdprDeleteMutationKey() {
  return ['crm', '/crm/objects/2026-09/companies/gdpr-delete', 'POST'] as const
}

export function getPostCrmObjects202609CompaniesGdprDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['gdpr-delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['companies']['gdpr-delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['companies']['gdpr-delete']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['companies']['gdpr-delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609CompaniesGdprDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].companies['gdpr-delete'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609CompaniesGdprDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['gdpr-delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.objects)['2026-09']['companies']['gdpr-delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['gdpr-delete']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['gdpr-delete']['post']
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
    const mutationDefaults = getPostCrmObjects202609CompaniesGdprDeleteMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609CompaniesMergeMutationKey() {
  return ['crm', '/crm/objects/2026-09/companies/merge', 'POST'] as const
}

export function getPostCrmObjects202609CompaniesMergeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['merge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['companies']['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['companies']['merge']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['companies']['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609CompaniesMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].companies.merge.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609CompaniesMerge<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['merge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.objects)['2026-09']['companies']['merge']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['merge']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['merge']['post']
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
    const mutationDefaults = getPostCrmObjects202609CompaniesMergeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609CompaniesSearchMutationKey() {
  return ['crm', '/crm/objects/2026-09/companies/search', 'POST'] as const
}

export function getPostCrmObjects202609CompaniesSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['companies']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['companies']['search']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['companies']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609CompaniesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].companies.search.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609CompaniesSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.objects)['2026-09']['companies']['search']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['search']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['companies']['search']['post']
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
    const mutationDefaults = getPostCrmObjects202609CompaniesSearchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCrmObjects202609CompaniesCompanyIdQueryKey(
  params: Parameters<(typeof client.crm.objects)['2026-09']['companies']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/objects/2026-09/companies/{companyId}', params, keyArgs] as const
}

export function getCrmObjects202609CompaniesCompanyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['companies']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjects202609CompaniesCompanyIdQueryKey>
  >({
    queryKey: getCrmObjects202609CompaniesCompanyIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .companies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCrmObjects202609CompaniesCompanyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']['companies']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmObjects202609CompaniesCompanyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmObjects202609CompaniesCompanyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteCrmObjects202609CompaniesCompanyIdMutationKey() {
  return ['crm', '/crm/objects/2026-09/companies/{companyId}', 'DELETE'] as const
}

export function getDeleteCrmObjects202609CompaniesCompanyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.objects)['2026-09']['companies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmObjects202609CompaniesCompanyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .companies(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCrmObjects202609CompaniesCompanyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']['companies']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['delete']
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
    const mutationDefaults = getDeleteCrmObjects202609CompaniesCompanyIdMutationOptions<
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

export function getPatchCrmObjects202609CompaniesCompanyIdMutationKey() {
  return ['crm', '/crm/objects/2026-09/companies/{companyId}', 'PATCH'] as const
}

export function getPatchCrmObjects202609CompaniesCompanyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.objects)['2026-09']['companies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['patch']>[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmObjects202609CompaniesCompanyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .companies(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCrmObjects202609CompaniesCompanyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']['companies']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['patch']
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
    const mutationDefaults = getPatchCrmObjects202609CompaniesCompanyIdMutationOptions<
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

export function getCrmObjects202609CompaniesCompanyIdAssociationsToObjectTypeQueryKey(
  params: Parameters<(typeof client.crm.objects)['2026-09']['companies']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['associations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['associations']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/objects/2026-09/companies/{companyId}/associations/{toObjectType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCrmObjects202609CompaniesCompanyIdAssociationsToObjectTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['associations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['associations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['companies']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['associations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['associations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['associations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjects202609CompaniesCompanyIdAssociationsToObjectTypeQueryKey>
  >({
    queryKey: getCrmObjects202609CompaniesCompanyIdAssociationsToObjectTypeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .companies(params)
        .associations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCrmObjects202609CompaniesCompanyIdAssociationsToObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['associations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['associations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']['companies']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['associations']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['associations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmObjects202609CompaniesCompanyIdAssociationsToObjectTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.objects)['2026-09']['companies']>['associations']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmObjects202609CompaniesCompanyIdAssociationsToObjectTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId<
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
  params: () => Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
    >
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId<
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
  params: () => Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId<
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
  params: () => Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
