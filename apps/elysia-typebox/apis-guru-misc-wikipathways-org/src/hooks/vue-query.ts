import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function usePostCreatePathway<
  TError = Exclude<Awaited<ReturnType<typeof client.createPathway.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.createPathway.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.createPathway.post>[0]
            options: Parameters<typeof client.createPathway.post>[1]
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
  const mutationDefaults = getPostCreatePathwayMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFindInteractionsQueryKey(
  options: Parameters<typeof client.findInteractions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['findInteractions', '/findInteractions', keyArgs] as const
}

export function getFindInteractionsQueryOptions(
  options: Parameters<typeof client.findInteractions.get>[0],
) {
  return {
    queryKey: getFindInteractionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.findInteractions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFindInteractions<
  TData = Extract<Awaited<ReturnType<typeof client.findInteractions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findInteractions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.findInteractions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.findInteractions.get>>, { error: null }>['data'],
          ReturnType<typeof getFindInteractionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.findInteractions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFindInteractionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.findInteractions.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFindPathwaysByLiteratureQueryKey(
  options: Parameters<typeof client.findPathwaysByLiterature.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['findPathwaysByLiterature', '/findPathwaysByLiterature', keyArgs] as const
}

export function getFindPathwaysByLiteratureQueryOptions(
  options: Parameters<typeof client.findPathwaysByLiterature.get>[0],
) {
  return {
    queryKey: getFindPathwaysByLiteratureQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.findPathwaysByLiterature.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFindPathwaysByLiterature<
  TData = Extract<
    Awaited<ReturnType<typeof client.findPathwaysByLiterature.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findPathwaysByLiterature.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.findPathwaysByLiterature.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.findPathwaysByLiterature.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFindPathwaysByLiteratureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.findPathwaysByLiterature.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFindPathwaysByLiteratureQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.findPathwaysByLiterature.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFindPathwaysByTextQueryKey(
  options: Parameters<typeof client.findPathwaysByText.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['findPathwaysByText', '/findPathwaysByText', keyArgs] as const
}

export function getFindPathwaysByTextQueryOptions(
  options: Parameters<typeof client.findPathwaysByText.get>[0],
) {
  return {
    queryKey: getFindPathwaysByTextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.findPathwaysByText.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFindPathwaysByText<
  TData = Extract<
    Awaited<ReturnType<typeof client.findPathwaysByText.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findPathwaysByText.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.findPathwaysByText.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.findPathwaysByText.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFindPathwaysByTextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.findPathwaysByText.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFindPathwaysByTextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.findPathwaysByText.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFindPathwaysByXrefQueryKey(
  options: Parameters<typeof client.findPathwaysByXref.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['findPathwaysByXref', '/findPathwaysByXref', keyArgs] as const
}

export function getFindPathwaysByXrefQueryOptions(
  options: Parameters<typeof client.findPathwaysByXref.get>[0],
) {
  return {
    queryKey: getFindPathwaysByXrefQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.findPathwaysByXref.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFindPathwaysByXref<
  TData = Extract<
    Awaited<ReturnType<typeof client.findPathwaysByXref.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findPathwaysByXref.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.findPathwaysByXref.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.findPathwaysByXref.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFindPathwaysByXrefQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.findPathwaysByXref.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFindPathwaysByXrefQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.findPathwaysByXref.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetColoredPathwayQueryKey(
  options: Parameters<typeof client.getColoredPathway.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getColoredPathway', '/getColoredPathway', keyArgs] as const
}

export function getGetColoredPathwayQueryOptions(
  options: Parameters<typeof client.getColoredPathway.get>[0],
) {
  return {
    queryKey: getGetColoredPathwayQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getColoredPathway.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetColoredPathway<
  TData = Extract<
    Awaited<ReturnType<typeof client.getColoredPathway.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getColoredPathway.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getColoredPathway.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getColoredPathway.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetColoredPathwayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getColoredPathway.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetColoredPathwayQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getColoredPathway.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetCurationTagHistoryQueryKey(
  options: Parameters<typeof client.getCurationTagHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getCurationTagHistory', '/getCurationTagHistory', keyArgs] as const
}

export function getGetCurationTagHistoryQueryOptions(
  options: Parameters<typeof client.getCurationTagHistory.get>[0],
) {
  return {
    queryKey: getGetCurationTagHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getCurationTagHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetCurationTagHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.getCurationTagHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getCurationTagHistory.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getCurationTagHistory.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getCurationTagHistory.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetCurationTagHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getCurationTagHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetCurationTagHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getCurationTagHistory.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetCurationTagsQueryKey(
  options: Parameters<typeof client.getCurationTags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getCurationTags', '/getCurationTags', keyArgs] as const
}

export function getGetCurationTagsQueryOptions(
  options: Parameters<typeof client.getCurationTags.get>[0],
) {
  return {
    queryKey: getGetCurationTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getCurationTags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetCurationTags<
  TData = Extract<Awaited<ReturnType<typeof client.getCurationTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getCurationTags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getCurationTags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getCurationTags.get>>, { error: null }>['data'],
          ReturnType<typeof getGetCurationTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getCurationTags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetCurationTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getCurationTags.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetCurationTagsByNameQueryKey(
  options: Parameters<typeof client.getCurationTagsByName.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getCurationTagsByName', '/getCurationTagsByName', keyArgs] as const
}

export function getGetCurationTagsByNameQueryOptions(
  options: Parameters<typeof client.getCurationTagsByName.get>[0],
) {
  return {
    queryKey: getGetCurationTagsByNameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getCurationTagsByName.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetCurationTagsByName<
  TData = Extract<
    Awaited<ReturnType<typeof client.getCurationTagsByName.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getCurationTagsByName.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getCurationTagsByName.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getCurationTagsByName.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetCurationTagsByNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getCurationTagsByName.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetCurationTagsByNameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getCurationTagsByName.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetOntologyTermsByPathwayQueryKey(
  options: Parameters<typeof client.getOntologyTermsByPathway.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getOntologyTermsByPathway', '/getOntologyTermsByPathway', keyArgs] as const
}

export function getGetOntologyTermsByPathwayQueryOptions(
  options: Parameters<typeof client.getOntologyTermsByPathway.get>[0],
) {
  return {
    queryKey: getGetOntologyTermsByPathwayQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getOntologyTermsByPathway.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetOntologyTermsByPathway<
  TData = Extract<
    Awaited<ReturnType<typeof client.getOntologyTermsByPathway.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getOntologyTermsByPathway.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getOntologyTermsByPathway.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getOntologyTermsByPathway.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetOntologyTermsByPathwayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getOntologyTermsByPathway.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetOntologyTermsByPathwayQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getOntologyTermsByPathway.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetPathwayQueryKey(options: Parameters<typeof client.getPathway.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPathway', '/getPathway', keyArgs] as const
}

export function getGetPathwayQueryOptions(options: Parameters<typeof client.getPathway.get>[0]) {
  return {
    queryKey: getGetPathwayQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getPathway.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetPathway<
  TData = Extract<Awaited<ReturnType<typeof client.getPathway.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathway.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getPathway.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getPathway.get>>, { error: null }>['data'],
          ReturnType<typeof getGetPathwayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getPathway.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetPathwayQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getPathway.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetPathwayAsQueryKey(options: Parameters<typeof client.getPathwayAs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPathwayAs', '/getPathwayAs', keyArgs] as const
}

export function getGetPathwayAsQueryOptions(
  options: Parameters<typeof client.getPathwayAs.get>[0],
) {
  return {
    queryKey: getGetPathwayAsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getPathwayAs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetPathwayAs<
  TData = Extract<Awaited<ReturnType<typeof client.getPathwayAs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathwayAs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getPathwayAs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getPathwayAs.get>>, { error: null }>['data'],
          ReturnType<typeof getGetPathwayAsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getPathwayAs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetPathwayAsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getPathwayAs.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetPathwayHistoryQueryKey(
  options: Parameters<typeof client.getPathwayHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPathwayHistory', '/getPathwayHistory', keyArgs] as const
}

export function getGetPathwayHistoryQueryOptions(
  options: Parameters<typeof client.getPathwayHistory.get>[0],
) {
  return {
    queryKey: getGetPathwayHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getPathwayHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetPathwayHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.getPathwayHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathwayHistory.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getPathwayHistory.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getPathwayHistory.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetPathwayHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getPathwayHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetPathwayHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getPathwayHistory.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetPathwayInfoQueryKey(
  options: Parameters<typeof client.getPathwayInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPathwayInfo', '/getPathwayInfo', keyArgs] as const
}

export function getGetPathwayInfoQueryOptions(
  options: Parameters<typeof client.getPathwayInfo.get>[0],
) {
  return {
    queryKey: getGetPathwayInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getPathwayInfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetPathwayInfo<
  TData = Extract<Awaited<ReturnType<typeof client.getPathwayInfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathwayInfo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getPathwayInfo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getPathwayInfo.get>>, { error: null }>['data'],
          ReturnType<typeof getGetPathwayInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getPathwayInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetPathwayInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getPathwayInfo.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetPathwaysByOntologyTermQueryKey(
  options: Parameters<typeof client.getPathwaysByOntologyTerm.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPathwaysByOntologyTerm', '/getPathwaysByOntologyTerm', keyArgs] as const
}

export function getGetPathwaysByOntologyTermQueryOptions(
  options: Parameters<typeof client.getPathwaysByOntologyTerm.get>[0],
) {
  return {
    queryKey: getGetPathwaysByOntologyTermQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getPathwaysByOntologyTerm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetPathwaysByOntologyTerm<
  TData = Extract<
    Awaited<ReturnType<typeof client.getPathwaysByOntologyTerm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPathwaysByOntologyTerm.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getPathwaysByOntologyTerm.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getPathwaysByOntologyTerm.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetPathwaysByOntologyTermQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getPathwaysByOntologyTerm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetPathwaysByOntologyTermQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getPathwaysByOntologyTerm.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetPathwaysByParentOntologyTermQueryKey(
  options: Parameters<typeof client.getPathwaysByParentOntologyTerm.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPathwaysByParentOntologyTerm', '/getPathwaysByParentOntologyTerm', keyArgs] as const
}

export function getGetPathwaysByParentOntologyTermQueryOptions(
  options: Parameters<typeof client.getPathwaysByParentOntologyTerm.get>[0],
) {
  return {
    queryKey: getGetPathwaysByParentOntologyTermQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getPathwaysByParentOntologyTerm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetPathwaysByParentOntologyTerm<
  TData = Extract<
    Awaited<ReturnType<typeof client.getPathwaysByParentOntologyTerm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.getPathwaysByParentOntologyTerm.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getPathwaysByParentOntologyTerm.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getPathwaysByParentOntologyTerm.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetPathwaysByParentOntologyTermQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getPathwaysByParentOntologyTerm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetPathwaysByParentOntologyTermQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getPathwaysByParentOntologyTerm.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetRecentChangesQueryKey(
  options: Parameters<typeof client.getRecentChanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getRecentChanges', '/getRecentChanges', keyArgs] as const
}

export function getGetRecentChangesQueryOptions(
  options: Parameters<typeof client.getRecentChanges.get>[0],
) {
  return {
    queryKey: getGetRecentChangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getRecentChanges.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetRecentChanges<
  TData = Extract<Awaited<ReturnType<typeof client.getRecentChanges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRecentChanges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getRecentChanges.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getRecentChanges.get>>, { error: null }>['data'],
          ReturnType<typeof getGetRecentChangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getRecentChanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetRecentChangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getRecentChanges.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetUserByOrcidQueryKey(
  options: Parameters<typeof client.getUserByOrcid.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getUserByOrcid', '/getUserByOrcid', keyArgs] as const
}

export function getGetUserByOrcidQueryOptions(
  options: Parameters<typeof client.getUserByOrcid.get>[0],
) {
  return {
    queryKey: getGetUserByOrcidQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getUserByOrcid.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetUserByOrcid<
  TData = Extract<Awaited<ReturnType<typeof client.getUserByOrcid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getUserByOrcid.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getUserByOrcid.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getUserByOrcid.get>>, { error: null }>['data'],
          ReturnType<typeof getGetUserByOrcidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getUserByOrcid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetUserByOrcidQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getUserByOrcid.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetXrefListQueryKey(options: Parameters<typeof client.getXrefList.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getXrefList', '/getXrefList', keyArgs] as const
}

export function getGetXrefListQueryOptions(options: Parameters<typeof client.getXrefList.get>[0]) {
  return {
    queryKey: getGetXrefListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getXrefList.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetXrefList<
  TData = Extract<Awaited<ReturnType<typeof client.getXrefList.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getXrefList.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getXrefList.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getXrefList.get>>, { error: null }>['data'],
          ReturnType<typeof getGetXrefListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getXrefList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetXrefListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getXrefList.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListOrganismsQueryKey(options?: Parameters<typeof client.listOrganisms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listOrganisms', '/listOrganisms', keyArgs] as const
}

export function getListOrganismsQueryOptions(
  options?: Parameters<typeof client.listOrganisms.get>[0],
) {
  return {
    queryKey: getListOrganismsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listOrganisms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListOrganisms<
  TData = Extract<Awaited<ReturnType<typeof client.listOrganisms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listOrganisms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.listOrganisms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.listOrganisms.get>>, { error: null }>['data'],
          ReturnType<typeof getListOrganismsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listOrganisms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListOrganismsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listOrganisms.get({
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

export function getListPathwaysQueryKey(options?: Parameters<typeof client.listPathways.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listPathways', '/listPathways', keyArgs] as const
}

export function getListPathwaysQueryOptions(
  options?: Parameters<typeof client.listPathways.get>[0],
) {
  return {
    queryKey: getListPathwaysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listPathways.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListPathways<
  TData = Extract<Awaited<ReturnType<typeof client.listPathways.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listPathways.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.listPathways.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.listPathways.get>>, { error: null }>['data'],
          ReturnType<typeof getListPathwaysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listPathways.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListPathwaysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listPathways.get({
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

export function getLoginQueryKey(options: Parameters<typeof client.login.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['login', '/login', keyArgs] as const
}

export function getLoginQueryOptions(options: Parameters<typeof client.login.get>[0]) {
  return {
    queryKey: getLoginQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.login.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogin<
  TData = Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
          ReturnType<typeof getLoginQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLoginQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.login.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRemoveCurationTagQueryKey(
  options: Parameters<typeof client.removeCurationTag.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['removeCurationTag', '/removeCurationTag', keyArgs] as const
}

export function getRemoveCurationTagQueryOptions(
  options: Parameters<typeof client.removeCurationTag.get>[0],
) {
  return {
    queryKey: getRemoveCurationTagQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.removeCurationTag.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRemoveCurationTag<
  TData = Extract<
    Awaited<ReturnType<typeof client.removeCurationTag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.removeCurationTag.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.removeCurationTag.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.removeCurationTag.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRemoveCurationTagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.removeCurationTag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRemoveCurationTagQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.removeCurationTag.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRemoveOntologyTagQueryKey(
  options: Parameters<typeof client.removeOntologyTag.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['removeOntologyTag', '/removeOntologyTag', keyArgs] as const
}

export function getRemoveOntologyTagQueryOptions(
  options: Parameters<typeof client.removeOntologyTag.get>[0],
) {
  return {
    queryKey: getRemoveOntologyTagQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.removeOntologyTag.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRemoveOntologyTag<
  TData = Extract<
    Awaited<ReturnType<typeof client.removeOntologyTag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.removeOntologyTag.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.removeOntologyTag.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.removeOntologyTag.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRemoveOntologyTagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.removeOntologyTag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRemoveOntologyTagQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.removeOntologyTag.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSaveCurationTagQueryKey(
  options: Parameters<typeof client.saveCurationTag.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saveCurationTag', '/saveCurationTag', keyArgs] as const
}

export function getSaveCurationTagQueryOptions(
  options: Parameters<typeof client.saveCurationTag.get>[0],
) {
  return {
    queryKey: getSaveCurationTagQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.saveCurationTag.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSaveCurationTag<
  TData = Extract<Awaited<ReturnType<typeof client.saveCurationTag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saveCurationTag.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.saveCurationTag.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.saveCurationTag.get>>, { error: null }>['data'],
          ReturnType<typeof getSaveCurationTagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.saveCurationTag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSaveCurationTagQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.saveCurationTag.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSaveOntologyTagQueryKey(
  options: Parameters<typeof client.saveOntologyTag.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saveOntologyTag', '/saveOntologyTag', keyArgs] as const
}

export function getSaveOntologyTagQueryOptions(
  options: Parameters<typeof client.saveOntologyTag.get>[0],
) {
  return {
    queryKey: getSaveOntologyTagQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.saveOntologyTag.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSaveOntologyTag<
  TData = Extract<Awaited<ReturnType<typeof client.saveOntologyTag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saveOntologyTag.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.saveOntologyTag.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.saveOntologyTag.get>>, { error: null }>['data'],
          ReturnType<typeof getSaveOntologyTagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.saveOntologyTag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSaveOntologyTagQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.saveOntologyTag.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUpdatePathwayQueryKey(options: Parameters<typeof client.updatePathway.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['updatePathway', '/updatePathway', keyArgs] as const
}

export function getUpdatePathwayQueryOptions(
  options: Parameters<typeof client.updatePathway.get>[0],
) {
  return {
    queryKey: getUpdatePathwayQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.updatePathway.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUpdatePathway<
  TData = Extract<Awaited<ReturnType<typeof client.updatePathway.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.updatePathway.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.updatePathway.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.updatePathway.get>>, { error: null }>['data'],
          ReturnType<typeof getUpdatePathwayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.updatePathway.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUpdatePathwayQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.updatePathway.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
