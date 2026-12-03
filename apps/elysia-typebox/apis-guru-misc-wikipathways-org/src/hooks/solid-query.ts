import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCreatePathwayKey() {
  return ['createPathway'] as const
}

export function getFindInteractionsKey() {
  return ['findInteractions'] as const
}

export function getFindPathwaysByLiteratureKey() {
  return ['findPathwaysByLiterature'] as const
}

export function getFindPathwaysByTextKey() {
  return ['findPathwaysByText'] as const
}

export function getFindPathwaysByXrefKey() {
  return ['findPathwaysByXref'] as const
}

export function getGetColoredPathwayKey() {
  return ['getColoredPathway'] as const
}

export function getGetCurationTagHistoryKey() {
  return ['getCurationTagHistory'] as const
}

export function getGetCurationTagsKey() {
  return ['getCurationTags'] as const
}

export function getGetCurationTagsByNameKey() {
  return ['getCurationTagsByName'] as const
}

export function getGetOntologyTermsByPathwayKey() {
  return ['getOntologyTermsByPathway'] as const
}

export function getGetPathwayKey() {
  return ['getPathway'] as const
}

export function getGetPathwayAsKey() {
  return ['getPathwayAs'] as const
}

export function getGetPathwayHistoryKey() {
  return ['getPathwayHistory'] as const
}

export function getGetPathwayInfoKey() {
  return ['getPathwayInfo'] as const
}

export function getGetPathwaysByOntologyTermKey() {
  return ['getPathwaysByOntologyTerm'] as const
}

export function getGetPathwaysByParentOntologyTermKey() {
  return ['getPathwaysByParentOntologyTerm'] as const
}

export function getGetRecentChangesKey() {
  return ['getRecentChanges'] as const
}

export function getGetUserByOrcidKey() {
  return ['getUserByOrcid'] as const
}

export function getGetXrefListKey() {
  return ['getXrefList'] as const
}

export function getListOrganismsKey() {
  return ['listOrganisms'] as const
}

export function getListPathwaysKey() {
  return ['listPathways'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getRemoveCurationTagKey() {
  return ['removeCurationTag'] as const
}

export function getRemoveOntologyTagKey() {
  return ['removeOntologyTag'] as const
}

export function getSaveCurationTagKey() {
  return ['saveCurationTag'] as const
}

export function getSaveOntologyTagKey() {
  return ['saveOntologyTag'] as const
}

export function getUpdatePathwayKey() {
  return ['updatePathway'] as const
}

export function getPostCreatePathwayMutationKey() {
  return ['createPathway', '/createPathway', 'POST'] as const
}

export function getPostCreatePathwayMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createPathway.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createPathway.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.createPathway.post>[0]
      options: Parameters<typeof client.createPathway.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreatePathwayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createPathway.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreatePathway<
  TError = Exclude<Awaited<ReturnType<typeof client.createPathway.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.createPathway.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.createPathway.post>[0]
            options: Parameters<typeof client.createPathway.post>[1]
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
    const mutationDefaults = getPostCreatePathwayMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFindInteractionsQueryKey(
  options: Parameters<typeof client.findInteractions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['findInteractions', '/findInteractions', keyArgs] as const
}

export function getFindInteractionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.findInteractions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findInteractions.get>>['error'], null>,
>(options: Parameters<typeof client.findInteractions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.findInteractions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFindInteractionsQueryKey>
  >({
    queryKey: getFindInteractionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.findInteractions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFindInteractions<
  TData = Extract<Awaited<ReturnType<typeof client.findInteractions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findInteractions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.findInteractions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFindInteractionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.findInteractions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFindInteractionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFindPathwaysByLiteratureQueryKey(
  options: Parameters<typeof client.findPathwaysByLiterature.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['findPathwaysByLiterature', '/findPathwaysByLiterature', keyArgs] as const
}

export function getFindPathwaysByLiteratureQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.findPathwaysByLiterature.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findPathwaysByLiterature.get>>['error'], null>,
>(options: Parameters<typeof client.findPathwaysByLiterature.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.findPathwaysByLiterature.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFindPathwaysByLiteratureQueryKey>
  >({
    queryKey: getFindPathwaysByLiteratureQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.findPathwaysByLiterature.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFindPathwaysByLiterature<
  TData = Extract<
    Awaited<ReturnType<typeof client.findPathwaysByLiterature.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findPathwaysByLiterature.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.findPathwaysByLiterature.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFindPathwaysByLiteratureQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.findPathwaysByLiterature.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFindPathwaysByLiteratureQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFindPathwaysByTextQueryKey(
  options: Parameters<typeof client.findPathwaysByText.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['findPathwaysByText', '/findPathwaysByText', keyArgs] as const
}

export function getFindPathwaysByTextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.findPathwaysByText.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findPathwaysByText.get>>['error'], null>,
>(options: Parameters<typeof client.findPathwaysByText.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.findPathwaysByText.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFindPathwaysByTextQueryKey>
  >({
    queryKey: getFindPathwaysByTextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.findPathwaysByText.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFindPathwaysByText<
  TData = Extract<
    Awaited<ReturnType<typeof client.findPathwaysByText.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findPathwaysByText.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.findPathwaysByText.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFindPathwaysByTextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.findPathwaysByText.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFindPathwaysByTextQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFindPathwaysByXrefQueryKey(
  options: Parameters<typeof client.findPathwaysByXref.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['findPathwaysByXref', '/findPathwaysByXref', keyArgs] as const
}

export function getFindPathwaysByXrefQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.findPathwaysByXref.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findPathwaysByXref.get>>['error'], null>,
>(options: Parameters<typeof client.findPathwaysByXref.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.findPathwaysByXref.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFindPathwaysByXrefQueryKey>
  >({
    queryKey: getFindPathwaysByXrefQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.findPathwaysByXref.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFindPathwaysByXref<
  TData = Extract<
    Awaited<ReturnType<typeof client.findPathwaysByXref.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findPathwaysByXref.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.findPathwaysByXref.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFindPathwaysByXrefQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.findPathwaysByXref.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFindPathwaysByXrefQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGetColoredPathwayQueryKey(
  options: Parameters<typeof client.getColoredPathway.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getColoredPathway', '/getColoredPathway', keyArgs] as const
}

export function getGetColoredPathwayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getColoredPathway.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getColoredPathway.get>>['error'], null>,
>(options: Parameters<typeof client.getColoredPathway.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getColoredPathway.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetColoredPathwayQueryKey>
  >({
    queryKey: getGetColoredPathwayQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getColoredPathway.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetColoredPathway<
  TData = Extract<
    Awaited<ReturnType<typeof client.getColoredPathway.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getColoredPathway.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getColoredPathway.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetColoredPathwayQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getColoredPathway.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetColoredPathwayQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGetCurationTagHistoryQueryKey(
  options: Parameters<typeof client.getCurationTagHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getCurationTagHistory', '/getCurationTagHistory', keyArgs] as const
}

export function getGetCurationTagHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getCurationTagHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getCurationTagHistory.get>>['error'], null>,
>(options: Parameters<typeof client.getCurationTagHistory.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getCurationTagHistory.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetCurationTagHistoryQueryKey>
  >({
    queryKey: getGetCurationTagHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getCurationTagHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetCurationTagHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.getCurationTagHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getCurationTagHistory.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getCurationTagHistory.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetCurationTagHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getCurationTagHistory.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetCurationTagHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGetCurationTagsQueryKey(
  options: Parameters<typeof client.getCurationTags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getCurationTags', '/getCurationTags', keyArgs] as const
}

export function getGetCurationTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getCurationTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getCurationTags.get>>['error'], null>,
>(options: Parameters<typeof client.getCurationTags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getCurationTags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetCurationTagsQueryKey>
  >({
    queryKey: getGetCurationTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getCurationTags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetCurationTags<
  TData = Extract<Awaited<ReturnType<typeof client.getCurationTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getCurationTags.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getCurationTags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetCurationTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getCurationTags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetCurationTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGetCurationTagsByNameQueryKey(
  options: Parameters<typeof client.getCurationTagsByName.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getCurationTagsByName', '/getCurationTagsByName', keyArgs] as const
}

export function getGetCurationTagsByNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getCurationTagsByName.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getCurationTagsByName.get>>['error'], null>,
>(options: Parameters<typeof client.getCurationTagsByName.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getCurationTagsByName.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetCurationTagsByNameQueryKey>
  >({
    queryKey: getGetCurationTagsByNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getCurationTagsByName.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetCurationTagsByName<
  TData = Extract<
    Awaited<ReturnType<typeof client.getCurationTagsByName.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getCurationTagsByName.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getCurationTagsByName.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetCurationTagsByNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getCurationTagsByName.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetCurationTagsByNameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGetOntologyTermsByPathwayQueryKey(
  options: Parameters<typeof client.getOntologyTermsByPathway.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getOntologyTermsByPathway', '/getOntologyTermsByPathway', keyArgs] as const
}

export function getGetOntologyTermsByPathwayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getOntologyTermsByPathway.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getOntologyTermsByPathway.get>>['error'], null>,
>(options: Parameters<typeof client.getOntologyTermsByPathway.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.getOntologyTermsByPathway.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetOntologyTermsByPathwayQueryKey>
  >({
    queryKey: getGetOntologyTermsByPathwayQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getOntologyTermsByPathway.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetOntologyTermsByPathway<
  TData = Extract<
    Awaited<ReturnType<typeof client.getOntologyTermsByPathway.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getOntologyTermsByPathway.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getOntologyTermsByPathway.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetOntologyTermsByPathwayQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getOntologyTermsByPathway.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetOntologyTermsByPathwayQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGetPathwayQueryKey(options: Parameters<typeof client.getPathway.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPathway', '/getPathway', keyArgs] as const
}

export function getGetPathwayQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getPathway.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathway.get>>['error'], null>,
>(options: Parameters<typeof client.getPathway.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getPathway.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetPathwayQueryKey>
  >({
    queryKey: getGetPathwayQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getPathway.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetPathway<
  TData = Extract<Awaited<ReturnType<typeof client.getPathway.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathway.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getPathway.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetPathwayQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getPathway.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetPathwayQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGetPathwayAsQueryKey(options: Parameters<typeof client.getPathwayAs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPathwayAs', '/getPathwayAs', keyArgs] as const
}

export function getGetPathwayAsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getPathwayAs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathwayAs.get>>['error'], null>,
>(options: Parameters<typeof client.getPathwayAs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getPathwayAs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetPathwayAsQueryKey>
  >({
    queryKey: getGetPathwayAsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getPathwayAs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetPathwayAs<
  TData = Extract<Awaited<ReturnType<typeof client.getPathwayAs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathwayAs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getPathwayAs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetPathwayAsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getPathwayAs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetPathwayAsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGetPathwayHistoryQueryKey(
  options: Parameters<typeof client.getPathwayHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPathwayHistory', '/getPathwayHistory', keyArgs] as const
}

export function getGetPathwayHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getPathwayHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathwayHistory.get>>['error'], null>,
>(options: Parameters<typeof client.getPathwayHistory.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getPathwayHistory.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetPathwayHistoryQueryKey>
  >({
    queryKey: getGetPathwayHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getPathwayHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetPathwayHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.getPathwayHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathwayHistory.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getPathwayHistory.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetPathwayHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getPathwayHistory.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetPathwayHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGetPathwayInfoQueryKey(
  options: Parameters<typeof client.getPathwayInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPathwayInfo', '/getPathwayInfo', keyArgs] as const
}

export function getGetPathwayInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getPathwayInfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathwayInfo.get>>['error'], null>,
>(options: Parameters<typeof client.getPathwayInfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getPathwayInfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetPathwayInfoQueryKey>
  >({
    queryKey: getGetPathwayInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getPathwayInfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetPathwayInfo<
  TData = Extract<Awaited<ReturnType<typeof client.getPathwayInfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathwayInfo.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getPathwayInfo.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetPathwayInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getPathwayInfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetPathwayInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGetPathwaysByOntologyTermQueryKey(
  options: Parameters<typeof client.getPathwaysByOntologyTerm.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPathwaysByOntologyTerm', '/getPathwaysByOntologyTerm', keyArgs] as const
}

export function getGetPathwaysByOntologyTermQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getPathwaysByOntologyTerm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathwaysByOntologyTerm.get>>['error'], null>,
>(options: Parameters<typeof client.getPathwaysByOntologyTerm.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.getPathwaysByOntologyTerm.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetPathwaysByOntologyTermQueryKey>
  >({
    queryKey: getGetPathwaysByOntologyTermQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getPathwaysByOntologyTerm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetPathwaysByOntologyTerm<
  TData = Extract<
    Awaited<ReturnType<typeof client.getPathwaysByOntologyTerm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathwaysByOntologyTerm.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getPathwaysByOntologyTerm.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetPathwaysByOntologyTermQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getPathwaysByOntologyTerm.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetPathwaysByOntologyTermQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGetPathwaysByParentOntologyTermQueryKey(
  options: Parameters<typeof client.getPathwaysByParentOntologyTerm.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPathwaysByParentOntologyTerm', '/getPathwaysByParentOntologyTerm', keyArgs] as const
}

export function getGetPathwaysByParentOntologyTermQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getPathwaysByParentOntologyTerm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.getPathwaysByParentOntologyTerm.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.getPathwaysByParentOntologyTerm.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.getPathwaysByParentOntologyTerm.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetPathwaysByParentOntologyTermQueryKey>
  >({
    queryKey: getGetPathwaysByParentOntologyTermQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getPathwaysByParentOntologyTerm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetPathwaysByParentOntologyTerm<
  TData = Extract<
    Awaited<ReturnType<typeof client.getPathwaysByParentOntologyTerm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.getPathwaysByParentOntologyTerm.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getPathwaysByParentOntologyTerm.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetPathwaysByParentOntologyTermQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getPathwaysByParentOntologyTerm.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGetPathwaysByParentOntologyTermQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGetRecentChangesQueryKey(
  options: Parameters<typeof client.getRecentChanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getRecentChanges', '/getRecentChanges', keyArgs] as const
}

export function getGetRecentChangesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getRecentChanges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRecentChanges.get>>['error'], null>,
>(options: Parameters<typeof client.getRecentChanges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getRecentChanges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetRecentChangesQueryKey>
  >({
    queryKey: getGetRecentChangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getRecentChanges.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetRecentChanges<
  TData = Extract<Awaited<ReturnType<typeof client.getRecentChanges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRecentChanges.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getRecentChanges.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetRecentChangesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getRecentChanges.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetRecentChangesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGetUserByOrcidQueryKey(
  options: Parameters<typeof client.getUserByOrcid.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getUserByOrcid', '/getUserByOrcid', keyArgs] as const
}

export function getGetUserByOrcidQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getUserByOrcid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getUserByOrcid.get>>['error'], null>,
>(options: Parameters<typeof client.getUserByOrcid.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getUserByOrcid.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetUserByOrcidQueryKey>
  >({
    queryKey: getGetUserByOrcidQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getUserByOrcid.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetUserByOrcid<
  TData = Extract<Awaited<ReturnType<typeof client.getUserByOrcid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getUserByOrcid.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getUserByOrcid.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetUserByOrcidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getUserByOrcid.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetUserByOrcidQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGetXrefListQueryKey(options: Parameters<typeof client.getXrefList.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getXrefList', '/getXrefList', keyArgs] as const
}

export function getGetXrefListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getXrefList.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getXrefList.get>>['error'], null>,
>(options: Parameters<typeof client.getXrefList.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getXrefList.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetXrefListQueryKey>
  >({
    queryKey: getGetXrefListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getXrefList.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetXrefList<
  TData = Extract<Awaited<ReturnType<typeof client.getXrefList.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getXrefList.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getXrefList.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetXrefListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getXrefList.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetXrefListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getListOrganismsQueryKey(options?: Parameters<typeof client.listOrganisms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listOrganisms', '/listOrganisms', keyArgs] as const
}

export function getListOrganismsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listOrganisms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listOrganisms.get>>['error'], null>,
>(options?: Parameters<typeof client.listOrganisms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listOrganisms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListOrganismsQueryKey>
  >({
    queryKey: getListOrganismsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listOrganisms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListOrganisms<
  TData = Extract<Awaited<ReturnType<typeof client.listOrganisms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listOrganisms.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.listOrganisms.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getListOrganismsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listOrganisms.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListOrganismsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getListPathwaysQueryKey(options?: Parameters<typeof client.listPathways.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listPathways', '/listPathways', keyArgs] as const
}

export function getListPathwaysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listPathways.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listPathways.get>>['error'], null>,
>(options?: Parameters<typeof client.listPathways.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listPathways.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListPathwaysQueryKey>
  >({
    queryKey: getListPathwaysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listPathways.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListPathways<
  TData = Extract<Awaited<ReturnType<typeof client.listPathways.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listPathways.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.listPathways.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getListPathwaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listPathways.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListPathwaysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLoginQueryKey(options: Parameters<typeof client.login.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['login', '/login', keyArgs] as const
}

export function getLoginQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.get>>['error'], null>,
>(options: Parameters<typeof client.login.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLoginQueryKey>
  >({
    queryKey: getLoginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.login.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLogin<
  TData = Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLoginQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.login.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getLoginQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRemoveCurationTagQueryKey(
  options: Parameters<typeof client.removeCurationTag.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['removeCurationTag', '/removeCurationTag', keyArgs] as const
}

export function getRemoveCurationTagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.removeCurationTag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.removeCurationTag.get>>['error'], null>,
>(options: Parameters<typeof client.removeCurationTag.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.removeCurationTag.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRemoveCurationTagQueryKey>
  >({
    queryKey: getRemoveCurationTagQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.removeCurationTag.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRemoveCurationTag<
  TData = Extract<
    Awaited<ReturnType<typeof client.removeCurationTag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.removeCurationTag.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.removeCurationTag.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRemoveCurationTagQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.removeCurationTag.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRemoveCurationTagQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRemoveOntologyTagQueryKey(
  options: Parameters<typeof client.removeOntologyTag.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['removeOntologyTag', '/removeOntologyTag', keyArgs] as const
}

export function getRemoveOntologyTagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.removeOntologyTag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.removeOntologyTag.get>>['error'], null>,
>(options: Parameters<typeof client.removeOntologyTag.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.removeOntologyTag.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRemoveOntologyTagQueryKey>
  >({
    queryKey: getRemoveOntologyTagQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.removeOntologyTag.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRemoveOntologyTag<
  TData = Extract<
    Awaited<ReturnType<typeof client.removeOntologyTag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.removeOntologyTag.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.removeOntologyTag.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRemoveOntologyTagQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.removeOntologyTag.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRemoveOntologyTagQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSaveCurationTagQueryKey(
  options: Parameters<typeof client.saveCurationTag.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saveCurationTag', '/saveCurationTag', keyArgs] as const
}

export function getSaveCurationTagQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.saveCurationTag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saveCurationTag.get>>['error'], null>,
>(options: Parameters<typeof client.saveCurationTag.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.saveCurationTag.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSaveCurationTagQueryKey>
  >({
    queryKey: getSaveCurationTagQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.saveCurationTag.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSaveCurationTag<
  TData = Extract<Awaited<ReturnType<typeof client.saveCurationTag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saveCurationTag.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.saveCurationTag.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSaveCurationTagQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.saveCurationTag.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSaveCurationTagQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSaveOntologyTagQueryKey(
  options: Parameters<typeof client.saveOntologyTag.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saveOntologyTag', '/saveOntologyTag', keyArgs] as const
}

export function getSaveOntologyTagQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.saveOntologyTag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saveOntologyTag.get>>['error'], null>,
>(options: Parameters<typeof client.saveOntologyTag.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.saveOntologyTag.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSaveOntologyTagQueryKey>
  >({
    queryKey: getSaveOntologyTagQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.saveOntologyTag.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSaveOntologyTag<
  TData = Extract<Awaited<ReturnType<typeof client.saveOntologyTag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saveOntologyTag.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.saveOntologyTag.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSaveOntologyTagQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.saveOntologyTag.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSaveOntologyTagQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUpdatePathwayQueryKey(options: Parameters<typeof client.updatePathway.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['updatePathway', '/updatePathway', keyArgs] as const
}

export function getUpdatePathwayQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.updatePathway.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.updatePathway.get>>['error'], null>,
>(options: Parameters<typeof client.updatePathway.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.updatePathway.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUpdatePathwayQueryKey>
  >({
    queryKey: getUpdatePathwayQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.updatePathway.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUpdatePathway<
  TData = Extract<Awaited<ReturnType<typeof client.updatePathway.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.updatePathway.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.updatePathway.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUpdatePathwayQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.updatePathway.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUpdatePathwayQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
