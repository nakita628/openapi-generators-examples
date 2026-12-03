import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getRepositoryKey() {
  return ['repository'] as const
}

export function getRepositoryEntryShowQueryKey(
  options: Parameters<typeof client.repository.entry.show.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/entry/show', keyArgs] as const
}

export function getRepositoryEntryShowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.entry.show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.repository.entry.show.get>>['error'], null>,
>(options: Parameters<typeof client.repository.entry.show.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.repository.entry.show.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoryEntryShowQueryKey>
  >({
    queryKey: getRepositoryEntryShowQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.entry.show.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoryEntryShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.entry.show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.repository.entry.show.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.entry.show.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoryEntryShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.repository.entry.show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRepositoryEntryShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositoryEntryShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.entry.show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.repository.entry.show.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.entry.show.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoryEntryShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.repository.entry.show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRepositoryEntryShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchType2017BoulderElectionExpendituresQueryKey(
  options?: Parameters<
    (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repository',
    '/repository/search/type/2017_boulder_election_expenditures',
    keyArgs,
  ] as const
}

export function getRepositorySearchType2017BoulderElectionExpendituresQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchType2017BoulderElectionExpendituresQueryKey>
  >({
    queryKey: getRepositorySearchType2017BoulderElectionExpendituresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type[
        '2017_boulder_election_expenditures'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchType2017BoulderElectionExpenditures<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchType2017BoulderElectionExpendituresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchType2017BoulderElectionExpendituresQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchType2017BoulderElectionExpenditures<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchType2017BoulderElectionExpendituresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchType2017BoulderElectionExpendituresQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeAnyQueryKey(
  options?: Parameters<typeof client.repository.search.type.any.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/any', keyArgs] as const
}

export function getRepositorySearchTypeAnyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.any.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.any.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.any.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.any.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeAnyQueryKey>
  >({
    queryKey: getRepositorySearchTypeAnyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.any.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeAny<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.any.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.any.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.any.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeAnyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.any.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeAnyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeAny<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.any.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.any.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.any.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeAnyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.any.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeAnyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeBeforeafterQueryKey(
  options?: Parameters<typeof client.repository.search.type.beforeafter.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/beforeafter', keyArgs] as const
}

export function getRepositorySearchTypeBeforeafterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.beforeafter.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBeforeafterQueryKey>
  >({
    queryKey: getRepositorySearchTypeBeforeafterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.beforeafter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBeforeafter<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBeforeafterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.beforeafter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBeforeafterQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBeforeafter<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBeforeafterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.beforeafter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBeforeafterQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBiblioQueryKey(
  options?: Parameters<typeof client.repository.search.type.biblio.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/biblio', keyArgs] as const
}

export function getRepositorySearchTypeBiblioQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.biblio.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBiblioQueryKey>
  >({
    queryKey: getRepositorySearchTypeBiblioQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.biblio.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBiblio<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBiblioQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.biblio.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeBiblioQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBiblio<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBiblioQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.biblio.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeBiblioQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeBioDicomQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_dicom.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_dicom', keyArgs] as const
}

export function getRepositorySearchTypeBioDicomQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_dicom.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioDicomQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioDicomQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_dicom.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioDicom<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioDicomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_dicom.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioDicomQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioDicom<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioDicomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_dicom.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioDicomQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioDicomTestQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_dicom_test.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_dicom_test', keyArgs] as const
}

export function getRepositorySearchTypeBioDicomTestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_dicom_test.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioDicomTestQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioDicomTestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_dicom_test.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioDicomTest<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioDicomTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_dicom_test.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioDicomTestQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioDicomTest<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioDicomTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_dicom_test.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioDicomTestQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioFastaQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_fasta.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_fasta', keyArgs] as const
}

export function getRepositorySearchTypeBioFastaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_fasta.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioFastaQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioFastaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_fasta.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioFasta<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioFastaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_fasta.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioFastaQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioFasta<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioFastaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_fasta.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioFastaQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioFastqQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_fastq.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_fastq', keyArgs] as const
}

export function getRepositorySearchTypeBioFastqQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_fastq.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioFastqQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioFastqQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_fastq.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioFastq<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioFastqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_fastq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioFastqQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioFastq<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioFastqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_fastq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioFastqQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioHmmerIndexQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_hmmer_index.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_hmmer_index', keyArgs] as const
}

export function getRepositorySearchTypeBioHmmerIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_hmmer_index.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioHmmerIndexQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioHmmerIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_hmmer_index.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioHmmerIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioHmmerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_hmmer_index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioHmmerIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioHmmerIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioHmmerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_hmmer_index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioHmmerIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioOmeTiffQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ome_tiff.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ome_tiff', keyArgs] as const
}

export function getRepositorySearchTypeBioOmeTiffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_ome_tiff.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioOmeTiffQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioOmeTiffQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_ome_tiff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioOmeTiff<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOmeTiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ome_tiff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioOmeTiffQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioOmeTiff<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOmeTiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ome_tiff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioOmeTiffQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioOntologyAssayQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_assay.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ontology_assay', keyArgs] as const
}

export function getRepositorySearchTypeBioOntologyAssayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_ontology_assay.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioOntologyAssayQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioOntologyAssayQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_ontology_assay.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioOntologyAssay<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOntologyAssayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_assay.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioOntologyAssayQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioOntologyAssay<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOntologyAssayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_assay.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioOntologyAssayQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioOntologyCohortQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_cohort.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ontology_cohort', keyArgs] as const
}

export function getRepositorySearchTypeBioOntologyCohortQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_ontology_cohort.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioOntologyCohortQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioOntologyCohortQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_ontology_cohort.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioOntologyCohort<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOntologyCohortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_cohort.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioOntologyCohortQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioOntologyCohort<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOntologyCohortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_cohort.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioOntologyCohortQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioOntologyPersonQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_person.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ontology_person', keyArgs] as const
}

export function getRepositorySearchTypeBioOntologyPersonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_ontology_person.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioOntologyPersonQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioOntologyPersonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_ontology_person.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioOntologyPerson<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOntologyPersonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_person.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioOntologyPersonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioOntologyPerson<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOntologyPersonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_person.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioOntologyPersonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioOntologySampleQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_sample.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ontology_sample', keyArgs] as const
}

export function getRepositorySearchTypeBioOntologySampleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_ontology_sample.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioOntologySampleQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioOntologySampleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_ontology_sample.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioOntologySample<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOntologySampleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_sample.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioOntologySampleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioOntologySample<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOntologySampleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_sample.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioOntologySampleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioOntologySeriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ontology_series', keyArgs] as const
}

export function getRepositorySearchTypeBioOntologySeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_ontology_series.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioOntologySeriesQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioOntologySeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_ontology_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioOntologySeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOntologySeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioOntologySeriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioOntologySeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOntologySeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioOntologySeriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioOntologyStudyQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_study.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ontology_study', keyArgs] as const
}

export function getRepositorySearchTypeBioOntologyStudyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_ontology_study.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioOntologyStudyQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioOntologyStudyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_ontology_study.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioOntologyStudy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOntologyStudyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_study.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioOntologyStudyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioOntologyStudy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioOntologyStudyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_study.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioOntologyStudyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioSamQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_sam.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_sam', keyArgs] as const
}

export function getRepositorySearchTypeBioSamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_sam.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioSamQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioSamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_sam.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioSam<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioSamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_sam.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeBioSamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioSam<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioSamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_sam.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeBioSamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeBioSfPdbQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_sf_pdb.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_sf_pdb', keyArgs] as const
}

export function getRepositorySearchTypeBioSfPdbQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_sf_pdb.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioSfPdbQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioSfPdbQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_sf_pdb.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioSfPdb<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioSfPdbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_sf_pdb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioSfPdbQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioSfPdb<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioSfPdbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_sf_pdb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioSfPdbQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioSraQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_sra.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_sra', keyArgs] as const
}

export function getRepositorySearchTypeBioSraQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_sra.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioSraQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioSraQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_sra.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioSra<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioSraQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_sra.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeBioSraQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioSra<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioSraQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_sra.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeBioSraQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeBioStockholmQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_stockholm.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_stockholm', keyArgs] as const
}

export function getRepositorySearchTypeBioStockholmQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_stockholm.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioStockholmQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioStockholmQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_stockholm.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioStockholm<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioStockholmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_stockholm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioStockholmQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioStockholm<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioStockholmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_stockholm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioStockholmQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBioTaxonomyQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_taxonomy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_taxonomy', keyArgs] as const
}

export function getRepositorySearchTypeBioTaxonomyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bio_taxonomy.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBioTaxonomyQueryKey>
  >({
    queryKey: getRepositorySearchTypeBioTaxonomyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bio_taxonomy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBioTaxonomy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioTaxonomyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_taxonomy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBioTaxonomyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBioTaxonomy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBioTaxonomyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_taxonomy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBioTaxonomyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBlogentryQueryKey(
  options?: Parameters<typeof client.repository.search.type.blogentry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/blogentry', keyArgs] as const
}

export function getRepositorySearchTypeBlogentryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.blogentry.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBlogentryQueryKey>
  >({
    queryKey: getRepositorySearchTypeBlogentryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.blogentry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBlogentry<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBlogentryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.blogentry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBlogentryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBlogentry<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBlogentryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.blogentry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBlogentryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBolderRentalHousingQueryKey(
  options?: Parameters<typeof client.repository.search.type.bolder_rental_housing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bolder_rental_housing', keyArgs] as const
}

export function getRepositorySearchTypeBolderRentalHousingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bolder_rental_housing.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBolderRentalHousingQueryKey>
  >({
    queryKey: getRepositorySearchTypeBolderRentalHousingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bolder_rental_housing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBolderRentalHousing<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBolderRentalHousingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bolder_rental_housing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBolderRentalHousingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBolderRentalHousing<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBolderRentalHousingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bolder_rental_housing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBolderRentalHousingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBookmarksQueryKey(
  options?: Parameters<typeof client.repository.search.type.bookmarks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bookmarks', keyArgs] as const
}

export function getRepositorySearchTypeBookmarksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.bookmarks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBookmarksQueryKey>
  >({
    queryKey: getRepositorySearchTypeBookmarksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.bookmarks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBookmarks<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBookmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bookmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBookmarksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBookmarks<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBookmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bookmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBookmarksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBostonCrimeQueryKey(
  options?: Parameters<typeof client.repository.search.type.boston_crime.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/boston_crime', keyArgs] as const
}

export function getRepositorySearchTypeBostonCrimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.boston_crime.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBostonCrimeQueryKey>
  >({
    queryKey: getRepositorySearchTypeBostonCrimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.boston_crime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBostonCrime<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBostonCrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boston_crime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBostonCrimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBostonCrime<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBostonCrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boston_crime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBostonCrimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBoulder2017ElectionContributionsQueryKey(
  options?: Parameters<
    typeof client.repository.search.type.boulder_2017_election_contributions.get
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repository',
    '/repository/search/type/boulder_2017_election_contributions',
    keyArgs,
  ] as const
}

export function getRepositorySearchTypeBoulder2017ElectionContributionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_2017_election_contributions.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_2017_election_contributions.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    typeof client.repository.search.type.boulder_2017_election_contributions.get
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.repository.search.type.boulder_2017_election_contributions.get>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBoulder2017ElectionContributionsQueryKey>
  >({
    queryKey: getRepositorySearchTypeBoulder2017ElectionContributionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.repository.search.type.boulder_2017_election_contributions.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBoulder2017ElectionContributions<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_2017_election_contributions.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_2017_election_contributions.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.boulder_2017_election_contributions.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulder2017ElectionContributionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.boulder_2017_election_contributions.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBoulder2017ElectionContributionsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBoulder2017ElectionContributions<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_2017_election_contributions.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_2017_election_contributions.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.boulder_2017_election_contributions.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulder2017ElectionContributionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.boulder_2017_election_contributions.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBoulder2017ElectionContributionsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBoulderCampaignContributionsQueryKey(
  options?: Parameters<typeof client.repository.search.type.boulder_campaign_contributions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/boulder_campaign_contributions', keyArgs] as const
}

export function getRepositorySearchTypeBoulderCampaignContributionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_campaign_contributions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_campaign_contributions.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<typeof client.repository.search.type.boulder_campaign_contributions.get>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.boulder_campaign_contributions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBoulderCampaignContributionsQueryKey>
  >({
    queryKey: getRepositorySearchTypeBoulderCampaignContributionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.repository.search.type.boulder_campaign_contributions.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBoulderCampaignContributions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_campaign_contributions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_campaign_contributions.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.boulder_campaign_contributions.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulderCampaignContributionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_campaign_contributions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBoulderCampaignContributionsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBoulderCampaignContributions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_campaign_contributions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_campaign_contributions.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.boulder_campaign_contributions.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulderCampaignContributionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_campaign_contributions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBoulderCampaignContributionsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBoulderConsultingServicesQueryKey(
  options?: Parameters<typeof client.repository.search.type.boulder_consulting_services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/boulder_consulting_services', keyArgs] as const
}

export function getRepositorySearchTypeBoulderConsultingServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_consulting_services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_consulting_services.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.boulder_consulting_services.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.boulder_consulting_services.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBoulderConsultingServicesQueryKey>
  >({
    queryKey: getRepositorySearchTypeBoulderConsultingServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.boulder_consulting_services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBoulderConsultingServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_consulting_services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_consulting_services.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.boulder_consulting_services.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulderConsultingServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_consulting_services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBoulderConsultingServicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBoulderConsultingServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_consulting_services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_consulting_services.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.boulder_consulting_services.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulderConsultingServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_consulting_services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBoulderConsultingServicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBoulderCountyVoterDetailsQueryKey(
  options?: Parameters<typeof client.repository.search.type.boulder_county_voter_details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/boulder_county_voter_details', keyArgs] as const
}

export function getRepositorySearchTypeBoulderCountyVoterDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_county_voter_details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_county_voter_details.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.boulder_county_voter_details.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.boulder_county_voter_details.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBoulderCountyVoterDetailsQueryKey>
  >({
    queryKey: getRepositorySearchTypeBoulderCountyVoterDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.boulder_county_voter_details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBoulderCountyVoterDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_county_voter_details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_county_voter_details.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.boulder_county_voter_details.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulderCountyVoterDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_county_voter_details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBoulderCountyVoterDetailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBoulderCountyVoterDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_county_voter_details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_county_voter_details.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.boulder_county_voter_details.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulderCountyVoterDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_county_voter_details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBoulderCountyVoterDetailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBoulderCrimesQueryKey(
  options?: Parameters<typeof client.repository.search.type.boulder_crimes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/boulder_crimes', keyArgs] as const
}

export function getRepositorySearchTypeBoulderCrimesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.boulder_crimes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBoulderCrimesQueryKey>
  >({
    queryKey: getRepositorySearchTypeBoulderCrimesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.boulder_crimes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBoulderCrimes<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulderCrimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_crimes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBoulderCrimesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBoulderCrimes<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulderCrimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_crimes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBoulderCrimesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBoulderEmailsQueryKey(
  options?: Parameters<typeof client.repository.search.type.boulder_emails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/boulder_emails', keyArgs] as const
}

export function getRepositorySearchTypeBoulderEmailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.boulder_emails.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBoulderEmailsQueryKey>
  >({
    queryKey: getRepositorySearchTypeBoulderEmailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.boulder_emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBoulderEmails<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulderEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBoulderEmailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBoulderEmails<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulderEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBoulderEmailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeBoulderEmployeeSalariesQueryKey(
  options?: Parameters<typeof client.repository.search.type.boulder_employee_salaries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/boulder_employee_salaries', keyArgs] as const
}

export function getRepositorySearchTypeBoulderEmployeeSalariesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_employee_salaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_employee_salaries.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.boulder_employee_salaries.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.boulder_employee_salaries.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeBoulderEmployeeSalariesQueryKey>
  >({
    queryKey: getRepositorySearchTypeBoulderEmployeeSalariesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.boulder_employee_salaries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeBoulderEmployeeSalaries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_employee_salaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_employee_salaries.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.boulder_employee_salaries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulderEmployeeSalariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_employee_salaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeBoulderEmployeeSalariesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeBoulderEmployeeSalaries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_employee_salaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.boulder_employee_salaries.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.boulder_employee_salaries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeBoulderEmployeeSalariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_employee_salaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeBoulderEmployeeSalariesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeCalendarQueryKey(
  options?: Parameters<typeof client.repository.search.type.calendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/calendar', keyArgs] as const
}

export function getRepositorySearchTypeCalendarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.calendar.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeCalendarQueryKey>
  >({
    queryKey: getRepositorySearchTypeCalendarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeCalendar<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeCalendarQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeCalendar<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeCalendarQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeCampaignDonorsQueryKey(
  options?: Parameters<typeof client.repository.search.type.campaign_donors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/campaign_donors', keyArgs] as const
}

export function getRepositorySearchTypeCampaignDonorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.campaign_donors.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeCampaignDonorsQueryKey>
  >({
    queryKey: getRepositorySearchTypeCampaignDonorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.campaign_donors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeCampaignDonors<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCampaignDonorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.campaign_donors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeCampaignDonorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeCampaignDonors<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCampaignDonorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.campaign_donors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeCampaignDonorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeCampaignExpendituresQueryKey(
  options?: Parameters<typeof client.repository.search.type.campaign_expenditures.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/campaign_expenditures', keyArgs] as const
}

export function getRepositorySearchTypeCampaignExpendituresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.campaign_expenditures.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeCampaignExpendituresQueryKey>
  >({
    queryKey: getRepositorySearchTypeCampaignExpendituresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.campaign_expenditures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeCampaignExpenditures<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCampaignExpendituresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.campaign_expenditures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeCampaignExpendituresQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeCampaignExpenditures<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCampaignExpendituresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.campaign_expenditures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeCampaignExpendituresQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeCataloglinkQueryKey(
  options?: Parameters<typeof client.repository.search.type.cataloglink.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/cataloglink', keyArgs] as const
}

export function getRepositorySearchTypeCataloglinkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.cataloglink.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeCataloglinkQueryKey>
  >({
    queryKey: getRepositorySearchTypeCataloglinkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.cataloglink.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeCataloglink<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCataloglinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.cataloglink.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeCataloglinkQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeCataloglink<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCataloglinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.cataloglink.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeCataloglinkQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeCdmGridQueryKey(
  options?: Parameters<typeof client.repository.search.type.cdm_grid.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/cdm_grid', keyArgs] as const
}

export function getRepositorySearchTypeCdmGridQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.cdm_grid.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeCdmGridQueryKey>
  >({
    queryKey: getRepositorySearchTypeCdmGridQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.cdm_grid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeCdmGrid<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCdmGridQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.cdm_grid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeCdmGridQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeCdmGrid<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCdmGridQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.cdm_grid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeCdmGridQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeChatroomQueryKey(
  options?: Parameters<typeof client.repository.search.type.chatroom.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/chatroom', keyArgs] as const
}

export function getRepositorySearchTypeChatroomQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.chatroom.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeChatroomQueryKey>
  >({
    queryKey: getRepositorySearchTypeChatroomQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.chatroom.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeChatroom<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeChatroomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.chatroom.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeChatroomQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeChatroom<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeChatroomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.chatroom.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeChatroomQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeColoradoWaterRightsQueryKey(
  options?: Parameters<typeof client.repository.search.type.colorado_water_rights.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/colorado_water_rights', keyArgs] as const
}

export function getRepositorySearchTypeColoradoWaterRightsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.colorado_water_rights.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeColoradoWaterRightsQueryKey>
  >({
    queryKey: getRepositorySearchTypeColoradoWaterRightsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.colorado_water_rights.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeColoradoWaterRights<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeColoradoWaterRightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.colorado_water_rights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeColoradoWaterRightsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeColoradoWaterRights<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeColoradoWaterRightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.colorado_water_rights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeColoradoWaterRightsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeCommitteeDonationsQueryKey(
  options?: Parameters<typeof client.repository.search.type.committee_donations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/committee_donations', keyArgs] as const
}

export function getRepositorySearchTypeCommitteeDonationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.committee_donations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeCommitteeDonationsQueryKey>
  >({
    queryKey: getRepositorySearchTypeCommitteeDonationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.committee_donations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeCommitteeDonations<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCommitteeDonationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.committee_donations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeCommitteeDonationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeCommitteeDonations<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCommitteeDonationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.committee_donations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeCommitteeDonationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeCommunityDatahubQueryKey(
  options?: Parameters<typeof client.repository.search.type.community_datahub.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/community_datahub', keyArgs] as const
}

export function getRepositorySearchTypeCommunityDatahubQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.community_datahub.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeCommunityDatahubQueryKey>
  >({
    queryKey: getRepositorySearchTypeCommunityDatahubQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.community_datahub.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeCommunityDatahub<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCommunityDatahubQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.community_datahub.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeCommunityDatahubQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeCommunityDatahub<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCommunityDatahubQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.community_datahub.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeCommunityDatahubQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeCommunityResourceQueryKey(
  options?: Parameters<typeof client.repository.search.type.community_resource.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/community_resource', keyArgs] as const
}

export function getRepositorySearchTypeCommunityResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.community_resource.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeCommunityResourceQueryKey>
  >({
    queryKey: getRepositorySearchTypeCommunityResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.community_resource.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeCommunityResource<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCommunityResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.community_resource.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeCommunityResourceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeCommunityResource<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeCommunityResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.community_resource.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeCommunityResourceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeConstructionPermitsQueryKey(
  options?: Parameters<typeof client.repository.search.type.construction_permits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/construction_permits', keyArgs] as const
}

export function getRepositorySearchTypeConstructionPermitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.construction_permits.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeConstructionPermitsQueryKey>
  >({
    queryKey: getRepositorySearchTypeConstructionPermitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.construction_permits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeConstructionPermits<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeConstructionPermitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.construction_permits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeConstructionPermitsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeConstructionPermits<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeConstructionPermitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.construction_permits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeConstructionPermitsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeContactQueryKey(
  options?: Parameters<typeof client.repository.search.type.contact.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/contact', keyArgs] as const
}

export function getRepositorySearchTypeContactQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.contact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.contact.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.contact.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.contact.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeContactQueryKey>
  >({
    queryKey: getRepositorySearchTypeContactQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.contact.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeContact<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.contact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.contact.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.contact.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.contact.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeContactQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeContact<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.contact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.contact.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.contact.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.contact.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeContactQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeDbCoIndicatorsQueryKey(
  options?: Parameters<typeof client.repository.search.type.db_co_indicators.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/db_co_indicators', keyArgs] as const
}

export function getRepositorySearchTypeDbCoIndicatorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.db_co_indicators.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeDbCoIndicatorsQueryKey>
  >({
    queryKey: getRepositorySearchTypeDbCoIndicatorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.db_co_indicators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeDbCoIndicators<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeDbCoIndicatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.db_co_indicators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeDbCoIndicatorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeDbCoIndicators<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeDbCoIndicatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.db_co_indicators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeDbCoIndicatorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeEarthSatelliteLandsatQueryKey(
  options?: Parameters<typeof client.repository.search.type.earth_satellite_landsat.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/earth_satellite_landsat', keyArgs] as const
}

export function getRepositorySearchTypeEarthSatelliteLandsatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.earth_satellite_landsat.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeEarthSatelliteLandsatQueryKey>
  >({
    queryKey: getRepositorySearchTypeEarthSatelliteLandsatQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.earth_satellite_landsat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeEarthSatelliteLandsat<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeEarthSatelliteLandsatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.earth_satellite_landsat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeEarthSatelliteLandsatQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeEarthSatelliteLandsat<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeEarthSatelliteLandsatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.earth_satellite_landsat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeEarthSatelliteLandsatQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeFaqQueryKey(
  options?: Parameters<typeof client.repository.search.type.faq.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/faq', keyArgs] as const
}

export function getRepositorySearchTypeFaqQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.faq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.faq.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.faq.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.faq.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeFaqQueryKey>
  >({
    queryKey: getRepositorySearchTypeFaqQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.faq.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeFaq<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.faq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.faq.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.faq.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFaqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.faq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeFaqQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeFaq<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.faq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.faq.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.faq.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFaqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.faq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeFaqQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeFecPacsQueryKey(
  options?: Parameters<typeof client.repository.search.type.fec_pacs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/fec_pacs', keyArgs] as const
}

export function getRepositorySearchTypeFecPacsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.fec_pacs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeFecPacsQueryKey>
  >({
    queryKey: getRepositorySearchTypeFecPacsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.fec_pacs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeFecPacs<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFecPacsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.fec_pacs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeFecPacsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeFecPacs<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFecPacsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.fec_pacs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeFecPacsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeFeccandidatesQueryKey(
  options?: Parameters<typeof client.repository.search.type.feccandidates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/feccandidates', keyArgs] as const
}

export function getRepositorySearchTypeFeccandidatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.feccandidates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeFeccandidatesQueryKey>
  >({
    queryKey: getRepositorySearchTypeFeccandidatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.feccandidates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeFeccandidates<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFeccandidatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.feccandidates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeFeccandidatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeFeccandidates<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFeccandidatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.feccandidates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeFeccandidatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeFeedQueryKey(
  options?: Parameters<typeof client.repository.search.type.feed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/feed', keyArgs] as const
}

export function getRepositorySearchTypeFeedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.feed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.feed.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.feed.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.feed.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeFeedQueryKey>
  >({
    queryKey: getRepositorySearchTypeFeedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.feed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeFeed<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.feed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.feed.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.feed.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFeedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.feed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeFeedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeFeed<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.feed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.feed.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.feed.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFeedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.feed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeFeedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeFileQueryKey(
  options?: Parameters<typeof client.repository.search.type.file.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/file', keyArgs] as const
}

export function getRepositorySearchTypeFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.file.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.file.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.file.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.file.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeFileQueryKey>
  >({
    queryKey: getRepositorySearchTypeFileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.file.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeFile<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.file.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.file.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.file.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.file.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeFileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeFile<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.file.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.file.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.file.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.file.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeFileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeFitsDataQueryKey(
  options?: Parameters<typeof client.repository.search.type.fits_data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/fits_data', keyArgs] as const
}

export function getRepositorySearchTypeFitsDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.fits_data.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeFitsDataQueryKey>
  >({
    queryKey: getRepositorySearchTypeFitsDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.fits_data.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeFitsData<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFitsDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.fits_data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeFitsDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeFitsData<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFitsDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.fits_data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeFitsDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeFtpQueryKey(
  options?: Parameters<typeof client.repository.search.type.ftp.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/ftp', keyArgs] as const
}

export function getRepositorySearchTypeFtpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.ftp.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeFtpQueryKey>
  >({
    queryKey: getRepositorySearchTypeFtpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.ftp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeFtp<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFtpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.ftp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeFtpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeFtp<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeFtpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.ftp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeFtpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeGadgetsCountdownQueryKey(
  options?: Parameters<typeof client.repository.search.type.gadgets_countdown.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/gadgets_countdown', keyArgs] as const
}

export function getRepositorySearchTypeGadgetsCountdownQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.gadgets_countdown.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGadgetsCountdownQueryKey>
  >({
    queryKey: getRepositorySearchTypeGadgetsCountdownQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.gadgets_countdown.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGadgetsCountdown<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGadgetsCountdownQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gadgets_countdown.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeGadgetsCountdownQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGadgetsCountdown<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGadgetsCountdownQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gadgets_countdown.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeGadgetsCountdownQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeGadgetsStockQueryKey(
  options?: Parameters<typeof client.repository.search.type.gadgets_stock.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/gadgets_stock', keyArgs] as const
}

export function getRepositorySearchTypeGadgetsStockQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.gadgets_stock.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGadgetsStockQueryKey>
  >({
    queryKey: getRepositorySearchTypeGadgetsStockQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.gadgets_stock.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGadgetsStock<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGadgetsStockQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gadgets_stock.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeGadgetsStockQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGadgetsStock<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGadgetsStockQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gadgets_stock.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeGadgetsStockQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeGadgetsWeatherQueryKey(
  options?: Parameters<typeof client.repository.search.type.gadgets_weather.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/gadgets_weather', keyArgs] as const
}

export function getRepositorySearchTypeGadgetsWeatherQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.gadgets_weather.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGadgetsWeatherQueryKey>
  >({
    queryKey: getRepositorySearchTypeGadgetsWeatherQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.gadgets_weather.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGadgetsWeather<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGadgetsWeatherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gadgets_weather.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeGadgetsWeatherQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGadgetsWeather<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGadgetsWeatherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gadgets_weather.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeGadgetsWeatherQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeGazeteerCensusTractsQueryKey(
  options?: Parameters<typeof client.repository.search.type.gazeteer_census_tracts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/gazeteer_census_tracts', keyArgs] as const
}

export function getRepositorySearchTypeGazeteerCensusTractsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.gazeteer_census_tracts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGazeteerCensusTractsQueryKey>
  >({
    queryKey: getRepositorySearchTypeGazeteerCensusTractsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.gazeteer_census_tracts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGazeteerCensusTracts<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGazeteerCensusTractsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gazeteer_census_tracts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeGazeteerCensusTractsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGazeteerCensusTracts<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGazeteerCensusTractsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gazeteer_census_tracts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeGazeteerCensusTractsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeGazeteerCountiesQueryKey(
  options?: Parameters<typeof client.repository.search.type.gazeteer_counties.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/gazeteer_counties', keyArgs] as const
}

export function getRepositorySearchTypeGazeteerCountiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.gazeteer_counties.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGazeteerCountiesQueryKey>
  >({
    queryKey: getRepositorySearchTypeGazeteerCountiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.gazeteer_counties.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGazeteerCounties<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGazeteerCountiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gazeteer_counties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeGazeteerCountiesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGazeteerCounties<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGazeteerCountiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gazeteer_counties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeGazeteerCountiesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeGeoGeojsonQueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_geojson.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_geojson', keyArgs] as const
}

export function getRepositorySearchTypeGeoGeojsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.geo_geojson.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGeoGeojsonQueryKey>
  >({
    queryKey: getRepositorySearchTypeGeoGeojsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.geo_geojson.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGeoGeojson<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoGeojsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_geojson.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeGeoGeojsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGeoGeojson<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoGeojsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_geojson.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeGeoGeojsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeGeoGeotiffQueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_geotiff.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_geotiff', keyArgs] as const
}

export function getRepositorySearchTypeGeoGeotiffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.geo_geotiff.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGeoGeotiffQueryKey>
  >({
    queryKey: getRepositorySearchTypeGeoGeotiffQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.geo_geotiff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGeoGeotiff<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoGeotiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_geotiff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeGeoGeotiffQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGeoGeotiff<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoGeotiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_geotiff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeGeoGeotiffQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeGeoGpxQueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_gpx.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_gpx', keyArgs] as const
}

export function getRepositorySearchTypeGeoGpxQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.geo_gpx.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGeoGpxQueryKey>
  >({
    queryKey: getRepositorySearchTypeGeoGpxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.geo_gpx.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGeoGpx<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoGpxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_gpx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeGeoGpxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGeoGpx<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoGpxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_gpx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeGeoGpxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeGeoHdf5QueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_hdf5.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_hdf5', keyArgs] as const
}

export function getRepositorySearchTypeGeoHdf5QueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.geo_hdf5.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGeoHdf5QueryKey>
  >({
    queryKey: getRepositorySearchTypeGeoHdf5QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.geo_hdf5.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGeoHdf5<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoHdf5QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_hdf5.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeGeoHdf5QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGeoHdf5<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoHdf5QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_hdf5.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeGeoHdf5QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeGeoKmlQueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_kml.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_kml', keyArgs] as const
}

export function getRepositorySearchTypeGeoKmlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.geo_kml.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGeoKmlQueryKey>
  >({
    queryKey: getRepositorySearchTypeGeoKmlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.geo_kml.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGeoKml<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoKmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_kml.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeGeoKmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGeoKml<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoKmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_kml.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeGeoKmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeGeoShapefileQueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_shapefile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_shapefile', keyArgs] as const
}

export function getRepositorySearchTypeGeoShapefileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.geo_shapefile.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGeoShapefileQueryKey>
  >({
    queryKey: getRepositorySearchTypeGeoShapefileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.geo_shapefile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGeoShapefile<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoShapefileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_shapefile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeGeoShapefileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGeoShapefile<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoShapefileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_shapefile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeGeoShapefileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeGeoShapefileFipsQueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_shapefile_fips.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_shapefile_fips', keyArgs] as const
}

export function getRepositorySearchTypeGeoShapefileFipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.geo_shapefile_fips.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGeoShapefileFipsQueryKey>
  >({
    queryKey: getRepositorySearchTypeGeoShapefileFipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.geo_shapefile_fips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGeoShapefileFips<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoShapefileFipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_shapefile_fips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeGeoShapefileFipsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGeoShapefileFips<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGeoShapefileFipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_shapefile_fips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeGeoShapefileFipsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeGlossaryQueryKey(
  options?: Parameters<typeof client.repository.search.type.glossary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/glossary', keyArgs] as const
}

export function getRepositorySearchTypeGlossaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.glossary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGlossaryQueryKey>
  >({
    queryKey: getRepositorySearchTypeGlossaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.glossary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGlossary<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGlossaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.glossary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeGlossaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGlossary<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGlossaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.glossary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeGlossaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeGridaggregationQueryKey(
  options?: Parameters<typeof client.repository.search.type.gridaggregation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/gridaggregation', keyArgs] as const
}

export function getRepositorySearchTypeGridaggregationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.gridaggregation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGridaggregationQueryKey>
  >({
    queryKey: getRepositorySearchTypeGridaggregationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.gridaggregation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGridaggregation<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGridaggregationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gridaggregation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeGridaggregationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGridaggregation<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGridaggregationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gridaggregation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeGridaggregationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeGroupQueryKey(
  options?: Parameters<typeof client.repository.search.type.group.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/group', keyArgs] as const
}

export function getRepositorySearchTypeGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.group.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.group.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.group.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeGroupQueryKey>
  >({
    queryKey: getRepositorySearchTypeGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.group.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.group.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.group.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.group.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeHipchatGroupQueryKey(
  options?: Parameters<typeof client.repository.search.type.hipchat_group.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/hipchat_group', keyArgs] as const
}

export function getRepositorySearchTypeHipchatGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.hipchat_group.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeHipchatGroupQueryKey>
  >({
    queryKey: getRepositorySearchTypeHipchatGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.hipchat_group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeHipchatGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeHipchatGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.hipchat_group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeHipchatGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeHipchatGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeHipchatGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.hipchat_group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeHipchatGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeHomepageQueryKey(
  options?: Parameters<typeof client.repository.search.type.homepage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/homepage', keyArgs] as const
}

export function getRepositorySearchTypeHomepageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.homepage.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeHomepageQueryKey>
  >({
    queryKey: getRepositorySearchTypeHomepageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.homepage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeHomepage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeHomepageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.homepage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeHomepageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeHomepage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeHomepageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.homepage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeHomepageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeIncidentQueryKey(
  options?: Parameters<typeof client.repository.search.type.incident.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/incident', keyArgs] as const
}

export function getRepositorySearchTypeIncidentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.incident.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.incident.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.incident.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.incident.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeIncidentQueryKey>
  >({
    queryKey: getRepositorySearchTypeIncidentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.incident.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeIncident<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.incident.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.incident.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.incident.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeIncidentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.incident.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeIncidentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeIncident<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.incident.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.incident.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.incident.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeIncidentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.incident.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeIncidentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeJeopardyQueryKey(
  options?: Parameters<typeof client.repository.search.type.jeopardy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/jeopardy', keyArgs] as const
}

export function getRepositorySearchTypeJeopardyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.jeopardy.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeJeopardyQueryKey>
  >({
    queryKey: getRepositorySearchTypeJeopardyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.jeopardy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeJeopardy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeJeopardyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.jeopardy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeJeopardyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeJeopardy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeJeopardyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.jeopardy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeJeopardyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeLatlonimageQueryKey(
  options?: Parameters<typeof client.repository.search.type.latlonimage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/latlonimage', keyArgs] as const
}

export function getRepositorySearchTypeLatlonimageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.latlonimage.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeLatlonimageQueryKey>
  >({
    queryKey: getRepositorySearchTypeLatlonimageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.latlonimage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeLatlonimage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLatlonimageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.latlonimage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeLatlonimageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeLatlonimage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLatlonimageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.latlonimage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeLatlonimageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeLidarCollectionQueryKey(
  options?: Parameters<typeof client.repository.search.type.lidar_collection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/lidar_collection', keyArgs] as const
}

export function getRepositorySearchTypeLidarCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.lidar_collection.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeLidarCollectionQueryKey>
  >({
    queryKey: getRepositorySearchTypeLidarCollectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.lidar_collection.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeLidarCollection<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLidarCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.lidar_collection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeLidarCollectionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeLidarCollection<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLidarCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.lidar_collection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeLidarCollectionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeLidarLasQueryKey(
  options?: Parameters<typeof client.repository.search.type.lidar_las.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/lidar_las', keyArgs] as const
}

export function getRepositorySearchTypeLidarLasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.lidar_las.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeLidarLasQueryKey>
  >({
    queryKey: getRepositorySearchTypeLidarLasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.lidar_las.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeLidarLas<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLidarLasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.lidar_las.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeLidarLasQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeLidarLas<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLidarLasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.lidar_las.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeLidarLasQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeLidarLvisQueryKey(
  options?: Parameters<typeof client.repository.search.type.lidar_lvis.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/lidar_lvis', keyArgs] as const
}

export function getRepositorySearchTypeLidarLvisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.lidar_lvis.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeLidarLvisQueryKey>
  >({
    queryKey: getRepositorySearchTypeLidarLvisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.lidar_lvis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeLidarLvis<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLidarLvisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.lidar_lvis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeLidarLvisQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeLidarLvis<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLidarLvisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.lidar_lvis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeLidarLvisQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeLinkQueryKey(
  options?: Parameters<typeof client.repository.search.type.link.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/link', keyArgs] as const
}

export function getRepositorySearchTypeLinkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.link.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.link.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.link.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.link.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeLinkQueryKey>
  >({
    queryKey: getRepositorySearchTypeLinkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.link.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeLink<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.link.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.link.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.link.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.link.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeLinkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeLink<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.link.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.link.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.link.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.link.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeLinkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeLocalfilesQueryKey(
  options?: Parameters<typeof client.repository.search.type.localfiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/localfiles', keyArgs] as const
}

export function getRepositorySearchTypeLocalfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.localfiles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeLocalfilesQueryKey>
  >({
    queryKey: getRepositorySearchTypeLocalfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.localfiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeLocalfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLocalfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.localfiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeLocalfilesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeLocalfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLocalfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.localfiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeLocalfilesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeLocationsQueryKey(
  options?: Parameters<typeof client.repository.search.type.locations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/locations', keyArgs] as const
}

export function getRepositorySearchTypeLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.locations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.locations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.locations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.locations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeLocationsQueryKey>
  >({
    queryKey: getRepositorySearchTypeLocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeLocations<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.locations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.locations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.locations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeLocationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeLocations<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.locations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.locations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.locations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeLocationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeMapGooglemapQueryKey(
  options?: Parameters<typeof client.repository.search.type.map_googlemap.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/map_googlemap', keyArgs] as const
}

export function getRepositorySearchTypeMapGooglemapQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.map_googlemap.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeMapGooglemapQueryKey>
  >({
    queryKey: getRepositorySearchTypeMapGooglemapQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.map_googlemap.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeMapGooglemap<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMapGooglemapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.map_googlemap.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeMapGooglemapQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeMapGooglemap<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMapGooglemapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.map_googlemap.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeMapGooglemapQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeMediaAudiofileQueryKey(
  options?: Parameters<typeof client.repository.search.type.media_audiofile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/media_audiofile', keyArgs] as const
}

export function getRepositorySearchTypeMediaAudiofileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.media_audiofile.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeMediaAudiofileQueryKey>
  >({
    queryKey: getRepositorySearchTypeMediaAudiofileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.media_audiofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeMediaAudiofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMediaAudiofileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_audiofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeMediaAudiofileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeMediaAudiofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMediaAudiofileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_audiofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeMediaAudiofileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeMediaImageloopQueryKey(
  options?: Parameters<typeof client.repository.search.type.media_imageloop.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/media_imageloop', keyArgs] as const
}

export function getRepositorySearchTypeMediaImageloopQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.media_imageloop.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeMediaImageloopQueryKey>
  >({
    queryKey: getRepositorySearchTypeMediaImageloopQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.media_imageloop.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeMediaImageloop<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMediaImageloopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_imageloop.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeMediaImageloopQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeMediaImageloop<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMediaImageloopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_imageloop.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeMediaImageloopQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeMediaPhotoalbumQueryKey(
  options?: Parameters<typeof client.repository.search.type.media_photoalbum.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/media_photoalbum', keyArgs] as const
}

export function getRepositorySearchTypeMediaPhotoalbumQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.media_photoalbum.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeMediaPhotoalbumQueryKey>
  >({
    queryKey: getRepositorySearchTypeMediaPhotoalbumQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.media_photoalbum.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeMediaPhotoalbum<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMediaPhotoalbumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_photoalbum.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeMediaPhotoalbumQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeMediaPhotoalbum<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMediaPhotoalbumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_photoalbum.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeMediaPhotoalbumQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeMediaVideoChannelQueryKey(
  options?: Parameters<typeof client.repository.search.type.media_video_channel.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/media_video_channel', keyArgs] as const
}

export function getRepositorySearchTypeMediaVideoChannelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.media_video_channel.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeMediaVideoChannelQueryKey>
  >({
    queryKey: getRepositorySearchTypeMediaVideoChannelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.media_video_channel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeMediaVideoChannel<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMediaVideoChannelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_video_channel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeMediaVideoChannelQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeMediaVideoChannel<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMediaVideoChannelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_video_channel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeMediaVideoChannelQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeMediaVideoQuicktimeQueryKey(
  options?: Parameters<typeof client.repository.search.type.media_video_quicktime.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/media_video_quicktime', keyArgs] as const
}

export function getRepositorySearchTypeMediaVideoQuicktimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.media_video_quicktime.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeMediaVideoQuicktimeQueryKey>
  >({
    queryKey: getRepositorySearchTypeMediaVideoQuicktimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.media_video_quicktime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeMediaVideoQuicktime<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMediaVideoQuicktimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_video_quicktime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeMediaVideoQuicktimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeMediaVideoQuicktime<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMediaVideoQuicktimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_video_quicktime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeMediaVideoQuicktimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeMediaYoutubevideoQueryKey(
  options?: Parameters<typeof client.repository.search.type.media_youtubevideo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/media_youtubevideo', keyArgs] as const
}

export function getRepositorySearchTypeMediaYoutubevideoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.media_youtubevideo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeMediaYoutubevideoQueryKey>
  >({
    queryKey: getRepositorySearchTypeMediaYoutubevideoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.media_youtubevideo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeMediaYoutubevideo<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMediaYoutubevideoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_youtubevideo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeMediaYoutubevideoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeMediaYoutubevideo<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeMediaYoutubevideoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_youtubevideo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeMediaYoutubevideoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeNotesQueryKey(
  options?: Parameters<typeof client.repository.search.type.notes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/notes', keyArgs] as const
}

export function getRepositorySearchTypeNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.notes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.notes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeNotesQueryKey>
  >({
    queryKey: getRepositorySearchTypeNotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeNotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.notes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeNotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.notes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeNotesJsonfileQueryKey(
  options?: Parameters<typeof client.repository.search.type.notes_jsonfile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/notes_jsonfile', keyArgs] as const
}

export function getRepositorySearchTypeNotesJsonfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.notes_jsonfile.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeNotesJsonfileQueryKey>
  >({
    queryKey: getRepositorySearchTypeNotesJsonfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.notes_jsonfile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeNotesJsonfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeNotesJsonfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.notes_jsonfile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeNotesJsonfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeNotesJsonfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeNotesJsonfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.notes_jsonfile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeNotesJsonfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeNotesNoteQueryKey(
  options?: Parameters<typeof client.repository.search.type.notes_note.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/notes_note', keyArgs] as const
}

export function getRepositorySearchTypeNotesNoteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.notes_note.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeNotesNoteQueryKey>
  >({
    queryKey: getRepositorySearchTypeNotesNoteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.notes_note.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeNotesNote<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeNotesNoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.notes_note.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeNotesNoteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeNotesNote<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeNotesNoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.notes_note.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeNotesNoteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeNotesNotebookQueryKey(
  options?: Parameters<typeof client.repository.search.type.notes_notebook.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/notes_notebook', keyArgs] as const
}

export function getRepositorySearchTypeNotesNotebookQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.notes_notebook.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeNotesNotebookQueryKey>
  >({
    queryKey: getRepositorySearchTypeNotesNotebookQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.notes_notebook.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeNotesNotebook<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeNotesNotebookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.notes_notebook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeNotesNotebookQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeNotesNotebook<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeNotesNotebookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.notes_notebook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeNotesNotebookQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeNwsfeedQueryKey(
  options?: Parameters<typeof client.repository.search.type.nwsfeed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/nwsfeed', keyArgs] as const
}

export function getRepositorySearchTypeNwsfeedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.nwsfeed.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeNwsfeedQueryKey>
  >({
    queryKey: getRepositorySearchTypeNwsfeedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.nwsfeed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeNwsfeed<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeNwsfeedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.nwsfeed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeNwsfeedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeNwsfeed<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeNwsfeedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.nwsfeed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeNwsfeedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeOpendaplinkQueryKey(
  options?: Parameters<typeof client.repository.search.type.opendaplink.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/opendaplink', keyArgs] as const
}

export function getRepositorySearchTypeOpendaplinkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.opendaplink.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeOpendaplinkQueryKey>
  >({
    queryKey: getRepositorySearchTypeOpendaplinkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.opendaplink.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeOpendaplink<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeOpendaplinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.opendaplink.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeOpendaplinkQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeOpendaplink<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeOpendaplinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.opendaplink.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeOpendaplinkQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeOwlClassQueryKey(
  options?: Parameters<(typeof client.repository.search.type)['owl.class']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/owl.class', keyArgs] as const
}

export function getRepositorySearchTypeOwlClassQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.repository.search.type)['owl.class']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeOwlClassQueryKey>
  >({
    queryKey: getRepositorySearchTypeOwlClassQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type['owl.class'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeOwlClass<
  TData = Extract<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeOwlClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.repository.search.type)['owl.class']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeOwlClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeOwlClass<
  TData = Extract<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeOwlClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.repository.search.type)['owl.class']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeOwlClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeOwlOntologyQueryKey(
  options?: Parameters<(typeof client.repository.search.type)['owl.ontology']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/owl.ontology', keyArgs] as const
}

export function getRepositorySearchTypeOwlOntologyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.repository.search.type)['owl.ontology']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeOwlOntologyQueryKey>
  >({
    queryKey: getRepositorySearchTypeOwlOntologyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type['owl.ontology'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeOwlOntology<
  TData = Extract<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeOwlOntologyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.repository.search.type)['owl.ontology']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeOwlOntologyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeOwlOntology<
  TData = Extract<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeOwlOntologyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.repository.search.type)['owl.ontology']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeOwlOntologyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypePasteitentryQueryKey(
  options?: Parameters<typeof client.repository.search.type.pasteitentry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/pasteitentry', keyArgs] as const
}

export function getRepositorySearchTypePasteitentryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.pasteitentry.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypePasteitentryQueryKey>
  >({
    queryKey: getRepositorySearchTypePasteitentryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.pasteitentry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypePasteitentry<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePasteitentryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.pasteitentry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypePasteitentryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypePasteitentry<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePasteitentryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.pasteitentry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypePasteitentryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypePointTextQueryKey(
  options?: Parameters<typeof client.repository.search.type.point_text.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/point_text', keyArgs] as const
}

export function getRepositorySearchTypePointTextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.point_text.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypePointTextQueryKey>
  >({
    queryKey: getRepositorySearchTypePointTextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.point_text.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypePointText<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePointTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.point_text.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypePointTextQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypePointText<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePointTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.point_text.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypePointTextQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypePoliceStopDataQueryKey(
  options?: Parameters<typeof client.repository.search.type.police_stop_data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/police_stop_data', keyArgs] as const
}

export function getRepositorySearchTypePoliceStopDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.police_stop_data.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypePoliceStopDataQueryKey>
  >({
    queryKey: getRepositorySearchTypePoliceStopDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.police_stop_data.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypePoliceStopData<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePoliceStopDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.police_stop_data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypePoliceStopDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypePoliceStopData<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePoliceStopDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.police_stop_data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypePoliceStopDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypePollQueryKey(
  options?: Parameters<typeof client.repository.search.type.poll.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/poll', keyArgs] as const
}

export function getRepositorySearchTypePollQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.poll.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.poll.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.poll.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.poll.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypePollQueryKey>
  >({
    queryKey: getRepositorySearchTypePollQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.poll.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypePoll<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.poll.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.poll.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.poll.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.poll.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypePollQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypePoll<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.poll.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.poll.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.poll.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.poll.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypePollQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectCampaignQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_campaign.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_campaign', keyArgs] as const
}

export function getRepositorySearchTypeProjectCampaignQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_campaign.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectCampaignQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectCampaignQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_campaign.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectCampaign<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectCampaignQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_campaign.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectCampaignQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectCampaign<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectCampaignQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_campaign.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectCampaignQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectCasestudyQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_casestudy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_casestudy', keyArgs] as const
}

export function getRepositorySearchTypeProjectCasestudyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_casestudy.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectCasestudyQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectCasestudyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_casestudy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectCasestudy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectCasestudyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_casestudy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectCasestudyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectCasestudy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectCasestudyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_casestudy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectCasestudyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectContributionQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_contribution.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_contribution', keyArgs] as const
}

export function getRepositorySearchTypeProjectContributionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_contribution.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectContributionQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectContributionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_contribution.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectContribution<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectContributionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_contribution.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectContributionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectContribution<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectContributionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_contribution.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectContributionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectDataformatQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_dataformat.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_dataformat', keyArgs] as const
}

export function getRepositorySearchTypeProjectDataformatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_dataformat.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectDataformatQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectDataformatQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_dataformat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectDataformat<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectDataformatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_dataformat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectDataformatQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectDataformat<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectDataformatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_dataformat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectDataformatQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectDatasetQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_dataset.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_dataset', keyArgs] as const
}

export function getRepositorySearchTypeProjectDatasetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_dataset.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectDatasetQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectDatasetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_dataset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectDataset<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_dataset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectDatasetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectDataset<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_dataset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectDatasetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectDeploymentQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_deployment.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_deployment', keyArgs] as const
}

export function getRepositorySearchTypeProjectDeploymentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_deployment.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectDeploymentQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectDeploymentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_deployment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectDeployment<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectDeploymentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_deployment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectDeploymentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectDeployment<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectDeploymentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_deployment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectDeploymentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectExperimentQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_experiment.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_experiment', keyArgs] as const
}

export function getRepositorySearchTypeProjectExperimentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_experiment.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectExperimentQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectExperimentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_experiment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectExperiment<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectExperimentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_experiment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectExperimentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectExperiment<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectExperimentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_experiment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectExperimentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectFieldnoteQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_fieldnote.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_fieldnote', keyArgs] as const
}

export function getRepositorySearchTypeProjectFieldnoteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_fieldnote.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectFieldnoteQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectFieldnoteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_fieldnote.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectFieldnote<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectFieldnoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_fieldnote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectFieldnoteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectFieldnote<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectFieldnoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_fieldnote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectFieldnoteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectGpsControlpointsQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_gps_controlpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_gps_controlpoints', keyArgs] as const
}

export function getRepositorySearchTypeProjectGpsControlpointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_controlpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.project_gps_controlpoints.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_gps_controlpoints.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_gps_controlpoints.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectGpsControlpointsQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectGpsControlpointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_gps_controlpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectGpsControlpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_controlpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.project_gps_controlpoints.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_gps_controlpoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectGpsControlpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_gps_controlpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectGpsControlpointsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectGpsControlpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_controlpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.project_gps_controlpoints.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_gps_controlpoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectGpsControlpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_gps_controlpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectGpsControlpointsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectGpsRawQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_gps_raw.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_gps_raw', keyArgs] as const
}

export function getRepositorySearchTypeProjectGpsRawQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_gps_raw.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectGpsRawQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectGpsRawQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_gps_raw.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectGpsRaw<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectGpsRawQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_gps_raw.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectGpsRawQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectGpsRaw<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectGpsRawQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_gps_raw.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectGpsRawQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectGpsRinexQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_gps_rinex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_gps_rinex', keyArgs] as const
}

export function getRepositorySearchTypeProjectGpsRinexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_gps_rinex.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectGpsRinexQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectGpsRinexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_gps_rinex.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectGpsRinex<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectGpsRinexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_gps_rinex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectGpsRinexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectGpsRinex<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectGpsRinexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_gps_rinex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectGpsRinexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectInstrumentQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_instrument.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_instrument', keyArgs] as const
}

export function getRepositorySearchTypeProjectInstrumentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_instrument.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectInstrumentQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectInstrumentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_instrument.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectInstrument<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectInstrumentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_instrument.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectInstrumentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectInstrument<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectInstrumentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_instrument.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectInstrumentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectLearningResourceQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_learning_resource.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_learning_resource', keyArgs] as const
}

export function getRepositorySearchTypeProjectLearningResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_learning_resource.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.project_learning_resource.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_learning_resource.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_learning_resource.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectLearningResourceQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectLearningResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_learning_resource.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectLearningResource<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_learning_resource.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.project_learning_resource.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_learning_resource.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectLearningResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_learning_resource.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectLearningResourceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectLearningResource<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_learning_resource.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.project_learning_resource.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_learning_resource.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectLearningResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_learning_resource.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectLearningResourceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectMeetingQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_meeting.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_meeting', keyArgs] as const
}

export function getRepositorySearchTypeProjectMeetingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_meeting.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectMeetingQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectMeetingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_meeting.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectMeeting<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectMeetingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_meeting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectMeetingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectMeeting<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectMeetingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_meeting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectMeetingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectOrganizationQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_organization.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_organization', keyArgs] as const
}

export function getRepositorySearchTypeProjectOrganizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_organization.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectOrganizationQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectOrganizationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_organization.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectOrganization<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_organization.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectOrganizationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectOrganization<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_organization.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectOrganizationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectProgramQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_program.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_program', keyArgs] as const
}

export function getRepositorySearchTypeProjectProgramQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_program.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectProgramQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectProgramQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_program.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectProgram<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectProgramQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_program.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectProgramQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectProgram<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectProgramQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_program.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectProgramQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectProjectQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_project.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_project', keyArgs] as const
}

export function getRepositorySearchTypeProjectProjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_project.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectProjectQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectProjectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_project.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectProject<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectProjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_project.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectProjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectProject<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectProjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_project.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectProjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectServiceQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_service.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_service', keyArgs] as const
}

export function getRepositorySearchTypeProjectServiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_service.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectServiceQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectServiceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_service.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectService<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectServiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_service.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectServiceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectService<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectServiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_service.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectServiceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectSiteQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_site.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_site', keyArgs] as const
}

export function getRepositorySearchTypeProjectSiteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_site.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectSiteQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectSiteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_site.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectSite<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectSiteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_site.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectSiteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectSite<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectSiteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_site.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectSiteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectSoftwarepackageQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_softwarepackage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_softwarepackage', keyArgs] as const
}

export function getRepositorySearchTypeProjectSoftwarepackageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_softwarepackage.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectSoftwarepackageQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectSoftwarepackageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_softwarepackage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectSoftwarepackage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectSoftwarepackageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_softwarepackage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectSoftwarepackageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectSoftwarepackage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectSoftwarepackageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_softwarepackage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectSoftwarepackageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectStandardNameQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_standard_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_standard_name', keyArgs] as const
}

export function getRepositorySearchTypeProjectStandardNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_standard_name.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectStandardNameQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectStandardNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_standard_name.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectStandardName<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectStandardNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_standard_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectStandardNameQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectStandardName<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectStandardNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_standard_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectStandardNameQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectSurveylocationQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_surveylocation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_surveylocation', keyArgs] as const
}

export function getRepositorySearchTypeProjectSurveylocationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_surveylocation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectSurveylocationQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectSurveylocationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_surveylocation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectSurveylocation<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectSurveylocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_surveylocation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectSurveylocationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectSurveylocation<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectSurveylocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_surveylocation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectSurveylocationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectTermQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_term.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_term', keyArgs] as const
}

export function getRepositorySearchTypeProjectTermQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_term.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectTermQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectTermQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_term.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectTerm<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectTermQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_term.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectTermQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectTerm<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectTermQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_term.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectTermQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectVisitQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_visit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_visit', keyArgs] as const
}

export function getRepositorySearchTypeProjectVisitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_visit.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectVisitQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectVisitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_visit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectVisit<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectVisitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_visit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectVisitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectVisit<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectVisitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_visit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectVisitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeProjectVocabularyQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_vocabulary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_vocabulary', keyArgs] as const
}

export function getRepositorySearchTypeProjectVocabularyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.project_vocabulary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeProjectVocabularyQueryKey>
  >({
    queryKey: getRepositorySearchTypeProjectVocabularyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.project_vocabulary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeProjectVocabulary<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectVocabularyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_vocabulary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeProjectVocabularyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeProjectVocabulary<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeProjectVocabularyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_vocabulary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeProjectVocabularyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypePropertySalesQueryKey(
  options?: Parameters<typeof client.repository.search.type.property_sales.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/property_sales', keyArgs] as const
}

export function getRepositorySearchTypePropertySalesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.property_sales.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypePropertySalesQueryKey>
  >({
    queryKey: getRepositorySearchTypePropertySalesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.property_sales.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypePropertySales<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePropertySalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.property_sales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypePropertySalesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypePropertySales<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePropertySalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.property_sales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypePropertySalesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypePropertydbQueryKey(
  options?: Parameters<typeof client.repository.search.type.propertydb.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/propertydb', keyArgs] as const
}

export function getRepositorySearchTypePropertydbQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.propertydb.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypePropertydbQueryKey>
  >({
    queryKey: getRepositorySearchTypePropertydbQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.propertydb.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypePropertydb<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePropertydbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.propertydb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypePropertydbQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypePropertydb<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePropertydbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.propertydb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypePropertydbQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypePythonNotebookQueryKey(
  options?: Parameters<typeof client.repository.search.type.python_notebook.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/python_notebook', keyArgs] as const
}

export function getRepositorySearchTypePythonNotebookQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.python_notebook.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypePythonNotebookQueryKey>
  >({
    queryKey: getRepositorySearchTypePythonNotebookQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.python_notebook.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypePythonNotebook<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePythonNotebookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.python_notebook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypePythonNotebookQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypePythonNotebook<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypePythonNotebookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.python_notebook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypePythonNotebookQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeSlackTeamQueryKey(
  options?: Parameters<typeof client.repository.search.type.slack_team.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/slack_team', keyArgs] as const
}

export function getRepositorySearchTypeSlackTeamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.slack_team.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeSlackTeamQueryKey>
  >({
    queryKey: getRepositorySearchTypeSlackTeamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.slack_team.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeSlackTeam<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeSlackTeamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.slack_team.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeSlackTeamQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeSlackTeam<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeSlackTeamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.slack_team.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeSlackTeamQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeStatusboardQueryKey(
  options?: Parameters<typeof client.repository.search.type.statusboard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/statusboard', keyArgs] as const
}

export function getRepositorySearchTypeStatusboardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.statusboard.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeStatusboardQueryKey>
  >({
    queryKey: getRepositorySearchTypeStatusboardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.statusboard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeStatusboard<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeStatusboardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.statusboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeStatusboardQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeStatusboard<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeStatusboardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.statusboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeStatusboardQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeSunrisesunsetQueryKey(
  options?: Parameters<typeof client.repository.search.type.sunrisesunset.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/sunrisesunset', keyArgs] as const
}

export function getRepositorySearchTypeSunrisesunsetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.sunrisesunset.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeSunrisesunsetQueryKey>
  >({
    queryKey: getRepositorySearchTypeSunrisesunsetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.sunrisesunset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeSunrisesunset<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeSunrisesunsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.sunrisesunset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeSunrisesunsetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeSunrisesunset<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeSunrisesunsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.sunrisesunset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeSunrisesunsetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTasksQueryKey(
  options?: Parameters<typeof client.repository.search.type.tasks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/tasks', keyArgs] as const
}

export function getRepositorySearchTypeTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.tasks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTasksQueryKey>
  >({
    queryKey: getRepositorySearchTypeTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTasks<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTasks<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeTmdbmoviesQueryKey(
  options?: Parameters<typeof client.repository.search.type.tmdbmovies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/tmdbmovies', keyArgs] as const
}

export function getRepositorySearchTypeTmdbmoviesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.tmdbmovies.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTmdbmoviesQueryKey>
  >({
    queryKey: getRepositorySearchTypeTmdbmoviesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.tmdbmovies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTmdbmovies<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTmdbmoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.tmdbmovies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTmdbmoviesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTmdbmovies<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTmdbmoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.tmdbmovies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTmdbmoviesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTodoQueryKey(
  options?: Parameters<typeof client.repository.search.type.todo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/todo', keyArgs] as const
}

export function getRepositorySearchTypeTodoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.todo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.todo.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.todo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.todo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTodoQueryKey>
  >({
    queryKey: getRepositorySearchTypeTodoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.todo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTodo<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.todo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.todo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.todo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTodoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.todo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeTodoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTodo<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.todo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.todo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.todo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTodoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.todo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeTodoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeTripEventQueryKey(
  options?: Parameters<typeof client.repository.search.type.trip_event.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/trip_event', keyArgs] as const
}

export function getRepositorySearchTypeTripEventQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.trip_event.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTripEventQueryKey>
  >({
    queryKey: getRepositorySearchTypeTripEventQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.trip_event.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTripEvent<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTripEventQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTripEventQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTripEvent<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTripEventQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTripEventQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTripFlightQueryKey(
  options?: Parameters<typeof client.repository.search.type.trip_flight.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/trip_flight', keyArgs] as const
}

export function getRepositorySearchTypeTripFlightQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.trip_flight.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTripFlightQueryKey>
  >({
    queryKey: getRepositorySearchTypeTripFlightQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.trip_flight.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTripFlight<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTripFlightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_flight.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTripFlightQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTripFlight<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTripFlightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_flight.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTripFlightQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTripHotelQueryKey(
  options?: Parameters<typeof client.repository.search.type.trip_hotel.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/trip_hotel', keyArgs] as const
}

export function getRepositorySearchTypeTripHotelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.trip_hotel.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTripHotelQueryKey>
  >({
    queryKey: getRepositorySearchTypeTripHotelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.trip_hotel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTripHotel<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTripHotelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_hotel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTripHotelQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTripHotel<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTripHotelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_hotel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTripHotelQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTripReportQueryKey(
  options?: Parameters<typeof client.repository.search.type.trip_report.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/trip_report', keyArgs] as const
}

export function getRepositorySearchTypeTripReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.trip_report.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTripReportQueryKey>
  >({
    queryKey: getRepositorySearchTypeTripReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.trip_report.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTripReport<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTripReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTripReportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTripReport<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTripReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTripReportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTripTripQueryKey(
  options?: Parameters<typeof client.repository.search.type.trip_trip.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/trip_trip', keyArgs] as const
}

export function getRepositorySearchTypeTripTripQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.trip_trip.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTripTripQueryKey>
  >({
    queryKey: getRepositorySearchTypeTripTripQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.trip_trip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTripTrip<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTripTripQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_trip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTripTripQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTripTrip<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTripTripQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_trip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTripTripQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeAwcMetarQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_awc_metar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_awc_metar', keyArgs] as const
}

export function getRepositorySearchTypeTypeAwcMetarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_awc_metar.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeAwcMetarQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeAwcMetarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_awc_metar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeAwcMetar<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeAwcMetarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_awc_metar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeAwcMetarQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeAwcMetar<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeAwcMetarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_awc_metar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeAwcMetarQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeBizStockseriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_biz_stockseries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_biz_stockseries', keyArgs] as const
}

export function getRepositorySearchTypeTypeBizStockseriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_biz_stockseries.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeBizStockseriesQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeBizStockseriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_biz_stockseries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeBizStockseries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeBizStockseriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_biz_stockseries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeBizStockseriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeBizStockseries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeBizStockseriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_biz_stockseries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeBizStockseriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeBlsSeriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_bls_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_bls_series', keyArgs] as const
}

export function getRepositorySearchTypeTypeBlsSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_bls_series.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeBlsSeriesQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeBlsSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_bls_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeBlsSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeBlsSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_bls_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeBlsSeriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeBlsSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeBlsSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_bls_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeBlsSeriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeBlsSurveyQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_bls_survey.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_bls_survey', keyArgs] as const
}

export function getRepositorySearchTypeTypeBlsSurveyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_bls_survey.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeBlsSurveyQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeBlsSurveyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_bls_survey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeBlsSurvey<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeBlsSurveyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_bls_survey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeBlsSurveyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeBlsSurvey<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeBlsSurveyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_bls_survey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeBlsSurveyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeCensusAcsQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_census_acs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_census_acs', keyArgs] as const
}

export function getRepositorySearchTypeTypeCensusAcsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_census_acs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeCensusAcsQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeCensusAcsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_census_acs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeCensusAcs<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeCensusAcsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_census_acs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeCensusAcsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeCensusAcs<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeCensusAcsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_census_acs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeCensusAcsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeDaymetQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_daymet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_daymet', keyArgs] as const
}

export function getRepositorySearchTypeTypeDaymetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_daymet.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeDaymetQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeDaymetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_daymet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeDaymet<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDaymetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_daymet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeDaymetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeDaymet<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDaymetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_daymet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeDaymetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeDbTableQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_db_table.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_db_table', keyArgs] as const
}

export function getRepositorySearchTypeTypeDbTableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_db_table.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeDbTableQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeDbTableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_db_table.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeDbTable<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDbTableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_db_table.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeDbTableQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeDbTable<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDbTableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_db_table.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeDbTableQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeDocumentCsvQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_document_csv.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_document_csv', keyArgs] as const
}

export function getRepositorySearchTypeTypeDocumentCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_document_csv.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeDocumentCsvQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeDocumentCsvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_document_csv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeDocumentCsv<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDocumentCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_csv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeDocumentCsvQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeDocumentCsv<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDocumentCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_csv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeDocumentCsvQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeDocumentDocQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_document_doc.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_document_doc', keyArgs] as const
}

export function getRepositorySearchTypeTypeDocumentDocQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_document_doc.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeDocumentDocQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeDocumentDocQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_document_doc.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeDocumentDoc<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDocumentDocQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_doc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeDocumentDocQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeDocumentDoc<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDocumentDocQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_doc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeDocumentDocQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeDocumentHtmlQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_document_html.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_document_html', keyArgs] as const
}

export function getRepositorySearchTypeTypeDocumentHtmlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_document_html.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeDocumentHtmlQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeDocumentHtmlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_document_html.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeDocumentHtml<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDocumentHtmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_html.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeDocumentHtmlQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeDocumentHtml<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDocumentHtmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_html.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeDocumentHtmlQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeDocumentPdfQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_document_pdf.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_document_pdf', keyArgs] as const
}

export function getRepositorySearchTypeTypeDocumentPdfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_document_pdf.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeDocumentPdfQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeDocumentPdfQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_document_pdf.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeDocumentPdf<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDocumentPdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_pdf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeDocumentPdfQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeDocumentPdf<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDocumentPdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_pdf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeDocumentPdfQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeDocumentPptQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_document_ppt.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_document_ppt', keyArgs] as const
}

export function getRepositorySearchTypeTypeDocumentPptQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_document_ppt.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeDocumentPptQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeDocumentPptQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_document_ppt.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeDocumentPpt<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDocumentPptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_ppt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeDocumentPptQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeDocumentPpt<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDocumentPptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_ppt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeDocumentPptQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeDocumentXlsQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_document_xls.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_document_xls', keyArgs] as const
}

export function getRepositorySearchTypeTypeDocumentXlsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_document_xls.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeDocumentXlsQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeDocumentXlsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_document_xls.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeDocumentXls<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDocumentXlsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_xls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeDocumentXlsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeDocumentXls<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDocumentXlsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_xls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeDocumentXlsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeDrilsdownCasestudyQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_drilsdown_casestudy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_drilsdown_casestudy', keyArgs] as const
}

export function getRepositorySearchTypeTypeDrilsdownCasestudyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_drilsdown_casestudy.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeDrilsdownCasestudyQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeDrilsdownCasestudyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_drilsdown_casestudy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeDrilsdownCasestudy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDrilsdownCasestudyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_drilsdown_casestudy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeDrilsdownCasestudyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeDrilsdownCasestudy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeDrilsdownCasestudyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_drilsdown_casestudy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeDrilsdownCasestudyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeEdgarFilingQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_edgar_filing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_edgar_filing', keyArgs] as const
}

export function getRepositorySearchTypeTypeEdgarFilingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_edgar_filing.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeEdgarFilingQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeEdgarFilingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_edgar_filing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeEdgarFiling<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEdgarFilingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_edgar_filing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeEdgarFilingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeEdgarFiling<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEdgarFilingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_edgar_filing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeEdgarFilingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeEiaCategoryQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_eia_category.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_eia_category', keyArgs] as const
}

export function getRepositorySearchTypeTypeEiaCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_eia_category.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeEiaCategoryQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeEiaCategoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_eia_category.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeEiaCategory<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEiaCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_eia_category.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeEiaCategoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeEiaCategory<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEiaCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_eia_category.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeEiaCategoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeEiaSeriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_eia_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_eia_series', keyArgs] as const
}

export function getRepositorySearchTypeTypeEiaSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_eia_series.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeEiaSeriesQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeEiaSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_eia_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeEiaSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEiaSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_eia_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeEiaSeriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeEiaSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEiaSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_eia_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeEiaSeriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeEsriFeatureserverQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_featureserver.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_featureserver', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriFeatureserverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_esri_featureserver.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeEsriFeatureserverQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeEsriFeatureserverQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_esri_featureserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeEsriFeatureserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriFeatureserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_featureserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeEsriFeatureserverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeEsriFeatureserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriFeatureserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_featureserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeEsriFeatureserverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeEsriGeometryserverQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_geometryserver.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_geometryserver', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriGeometryserverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_esri_geometryserver.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeEsriGeometryserverQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeEsriGeometryserverQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_esri_geometryserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeEsriGeometryserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriGeometryserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_geometryserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeEsriGeometryserverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeEsriGeometryserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriGeometryserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_geometryserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeEsriGeometryserverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeEsriGpserverQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_gpserver.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_gpserver', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriGpserverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_esri_gpserver.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeEsriGpserverQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeEsriGpserverQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_esri_gpserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeEsriGpserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriGpserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_gpserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeEsriGpserverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeEsriGpserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriGpserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_gpserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeEsriGpserverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeEsriImageserverQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_imageserver.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_imageserver', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriImageserverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_esri_imageserver.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeEsriImageserverQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeEsriImageserverQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_esri_imageserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeEsriImageserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriImageserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_imageserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeEsriImageserverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeEsriImageserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriImageserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_imageserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeEsriImageserverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeEsriLayerQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_layer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_layer', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriLayerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_esri_layer.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeEsriLayerQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeEsriLayerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_esri_layer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeEsriLayer<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriLayerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_layer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeEsriLayerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeEsriLayer<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriLayerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_layer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeEsriLayerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeEsriMapserverQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_mapserver.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_mapserver', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriMapserverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_esri_mapserver.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeEsriMapserverQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeEsriMapserverQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_esri_mapserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeEsriMapserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriMapserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_mapserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeEsriMapserverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeEsriMapserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriMapserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_mapserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeEsriMapserverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeEsriRestfolderQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_restfolder.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_restfolder', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriRestfolderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_esri_restfolder.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeEsriRestfolderQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeEsriRestfolderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_esri_restfolder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeEsriRestfolder<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriRestfolderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_restfolder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeEsriRestfolderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeEsriRestfolder<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriRestfolderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_restfolder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeEsriRestfolderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeEsriRestserverQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_restserver.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_restserver', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriRestserverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_esri_restserver.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeEsriRestserverQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeEsriRestserverQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_esri_restserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeEsriRestserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriRestserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_restserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeEsriRestserverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeEsriRestserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriRestserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_restserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeEsriRestserverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeEsriRestserviceQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_restservice.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_restservice', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriRestserviceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_esri_restservice.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeEsriRestserviceQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeEsriRestserviceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_esri_restservice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeEsriRestservice<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriRestserviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_restservice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeEsriRestserviceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeEsriRestservice<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeEsriRestserviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_restservice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeEsriRestserviceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeExtremesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_extremes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_extremes', keyArgs] as const
}

export function getRepositorySearchTypeTypeExtremesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_extremes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeExtremesQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeExtremesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_extremes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeExtremes<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeExtremesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_extremes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeExtremesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeExtremes<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeExtremesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_extremes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeExtremesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeFredCategoryQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_fred_category.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_fred_category', keyArgs] as const
}

export function getRepositorySearchTypeTypeFredCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_fred_category.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeFredCategoryQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeFredCategoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_fred_category.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeFredCategory<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeFredCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_fred_category.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeFredCategoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeFredCategory<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeFredCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_fred_category.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeFredCategoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeFredSeriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_fred_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_fred_series', keyArgs] as const
}

export function getRepositorySearchTypeTypeFredSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_fred_series.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeFredSeriesQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeFredSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_fred_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeFredSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeFredSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_fred_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeFredSeriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeFredSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeFredSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_fred_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeFredSeriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeGtfsAgencyQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_agency.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_gtfs_agency', keyArgs] as const
}

export function getRepositorySearchTypeTypeGtfsAgencyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_gtfs_agency.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeGtfsAgencyQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeGtfsAgencyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_gtfs_agency.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeGtfsAgency<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeGtfsAgencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_agency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeGtfsAgencyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeGtfsAgency<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeGtfsAgencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_agency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeGtfsAgencyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeGtfsRouteQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_route.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_gtfs_route', keyArgs] as const
}

export function getRepositorySearchTypeTypeGtfsRouteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_gtfs_route.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeGtfsRouteQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeGtfsRouteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_gtfs_route.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeGtfsRoute<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeGtfsRouteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_route.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeGtfsRouteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeGtfsRoute<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeGtfsRouteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_route.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeGtfsRouteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeGtfsRoutesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_routes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_gtfs_routes', keyArgs] as const
}

export function getRepositorySearchTypeTypeGtfsRoutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_gtfs_routes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeGtfsRoutesQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeGtfsRoutesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_gtfs_routes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeGtfsRoutes<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeGtfsRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeGtfsRoutesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeGtfsRoutes<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeGtfsRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeGtfsRoutesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeGtfsStopQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_stop.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_gtfs_stop', keyArgs] as const
}

export function getRepositorySearchTypeTypeGtfsStopQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_gtfs_stop.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeGtfsStopQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeGtfsStopQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_gtfs_stop.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeGtfsStop<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeGtfsStopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_stop.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeGtfsStopQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeGtfsStop<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeGtfsStopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_stop.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeGtfsStopQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeGtfsStopsQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_stops.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_gtfs_stops', keyArgs] as const
}

export function getRepositorySearchTypeTypeGtfsStopsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_gtfs_stops.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeGtfsStopsQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeGtfsStopsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_gtfs_stops.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeGtfsStops<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeGtfsStopsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_stops.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeGtfsStopsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeGtfsStops<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeGtfsStopsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_stops.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeGtfsStopsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeGtfsTripQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_trip.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_gtfs_trip', keyArgs] as const
}

export function getRepositorySearchTypeTypeGtfsTripQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_gtfs_trip.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeGtfsTripQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeGtfsTripQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_gtfs_trip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeGtfsTrip<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeGtfsTripQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_trip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeGtfsTripQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeGtfsTrip<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeGtfsTripQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_trip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeGtfsTripQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeHazarddataQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_hazarddata.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_hazarddata', keyArgs] as const
}

export function getRepositorySearchTypeTypeHazarddataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_hazarddata.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeHazarddataQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeHazarddataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_hazarddata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeHazarddata<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeHazarddataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_hazarddata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeHazarddataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeHazarddata<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeHazarddataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_hazarddata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeHazarddataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeHydroColoradoQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_hydro_colorado.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_hydro_colorado', keyArgs] as const
}

export function getRepositorySearchTypeTypeHydroColoradoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_hydro_colorado.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeHydroColoradoQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeHydroColoradoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_hydro_colorado.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeHydroColorado<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeHydroColoradoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_hydro_colorado.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeHydroColoradoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeHydroColorado<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeHydroColoradoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_hydro_colorado.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeHydroColoradoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeIdvBundleQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_idv_bundle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_idv_bundle', keyArgs] as const
}

export function getRepositorySearchTypeTypeIdvBundleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_idv_bundle.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeIdvBundleQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeIdvBundleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_idv_bundle.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeIdvBundle<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeIdvBundleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_idv_bundle.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeIdvBundleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeIdvBundle<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeIdvBundleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_idv_bundle.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeIdvBundleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeImageQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_image.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_image', keyArgs] as const
}

export function getRepositorySearchTypeTypeImageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_image.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeImageQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeImageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_image.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeImage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeImageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_image.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeImageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeImage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeImageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_image.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeImageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeImageAirportQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_image_airport.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_image_airport', keyArgs] as const
}

export function getRepositorySearchTypeTypeImageAirportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_image_airport.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeImageAirportQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeImageAirportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_image_airport.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeImageAirport<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeImageAirportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_image_airport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeImageAirportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeImageAirport<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeImageAirportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_image_airport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeImageAirportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeImageWebcamQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_image_webcam.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_image_webcam', keyArgs] as const
}

export function getRepositorySearchTypeTypeImageWebcamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_image_webcam.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeImageWebcamQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeImageWebcamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_image_webcam.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeImageWebcam<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeImageWebcamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_image_webcam.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeImageWebcamQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeImageWebcam<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeImageWebcamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_image_webcam.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeImageWebcamQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeMbQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_mb.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_mb', keyArgs] as const
}

export function getRepositorySearchTypeTypeMbQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_mb.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeMbQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeMbQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_mb.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeMb<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeMbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_mb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeTypeMbQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeMb<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeMbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_mb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeTypeMbQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeMbCollectionQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_mb_collection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_mb_collection', keyArgs] as const
}

export function getRepositorySearchTypeTypeMbCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_mb_collection.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeMbCollectionQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeMbCollectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_mb_collection.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeMbCollection<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeMbCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_mb_collection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeMbCollectionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeMbCollection<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeMbCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_mb_collection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeMbCollectionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeMbPointBasicQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_mb_point_basic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_mb_point_basic', keyArgs] as const
}

export function getRepositorySearchTypeTypeMbPointBasicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_mb_point_basic.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeMbPointBasicQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeMbPointBasicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_mb_point_basic.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeMbPointBasic<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeMbPointBasicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_mb_point_basic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeMbPointBasicQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeMbPointBasic<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeMbPointBasicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_mb_point_basic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeMbPointBasicQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeMetametaDictionaryQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_metameta_dictionary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_metameta_dictionary', keyArgs] as const
}

export function getRepositorySearchTypeTypeMetametaDictionaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_metameta_dictionary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeMetametaDictionaryQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeMetametaDictionaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_metameta_dictionary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeMetametaDictionary<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeMetametaDictionaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_metameta_dictionary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeMetametaDictionaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeMetametaDictionary<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeMetametaDictionaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_metameta_dictionary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeMetametaDictionaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeMetametaFieldQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_metameta_field.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_metameta_field', keyArgs] as const
}

export function getRepositorySearchTypeTypeMetametaFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_metameta_field.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeMetametaFieldQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeMetametaFieldQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_metameta_field.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeMetametaField<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeMetametaFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_metameta_field.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeMetametaFieldQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeMetametaField<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeMetametaFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_metameta_field.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeMetametaFieldQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeNasaamesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_nasaames.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_nasaames', keyArgs] as const
}

export function getRepositorySearchTypeTypeNasaamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_nasaames.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeNasaamesQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeNasaamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_nasaames.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeNasaames<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeNasaamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_nasaames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeNasaamesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeNasaames<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeNasaamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_nasaames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeNasaamesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeNcssQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_ncss.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_ncss', keyArgs] as const
}

export function getRepositorySearchTypeTypeNcssQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_ncss.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeNcssQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeNcssQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_ncss.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeNcss<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeNcssQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_ncss.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeNcssQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeNcss<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeNcssQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_ncss.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeNcssQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeNitfQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_nitf.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_nitf', keyArgs] as const
}

export function getRepositorySearchTypeTypeNitfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_nitf.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeNitfQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeNitfQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_nitf.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeNitf<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeNitfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_nitf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeNitfQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeNitf<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeNitfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_nitf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeNitfQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointAmerifluxLevel2QueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ameriflux_level2.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ameriflux_level2', keyArgs] as const
}

export function getRepositorySearchTypeTypePointAmerifluxLevel2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ameriflux_level2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ameriflux_level2.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_ameriflux_level2.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_ameriflux_level2.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointAmerifluxLevel2QueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointAmerifluxLevel2QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_ameriflux_level2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointAmerifluxLevel2<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ameriflux_level2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ameriflux_level2.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_ameriflux_level2.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointAmerifluxLevel2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ameriflux_level2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointAmerifluxLevel2QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointAmerifluxLevel2<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ameriflux_level2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ameriflux_level2.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_ameriflux_level2.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointAmerifluxLevel2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ameriflux_level2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointAmerifluxLevel2QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointAmrcFinalQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_amrc_final.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_amrc_final', keyArgs] as const
}

export function getRepositorySearchTypeTypePointAmrcFinalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_amrc_final.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointAmrcFinalQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointAmrcFinalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_amrc_final.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointAmrcFinal<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointAmrcFinalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_amrc_final.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointAmrcFinalQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointAmrcFinal<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointAmrcFinalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_amrc_final.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointAmrcFinalQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointAmrcFreewaveQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_amrc_freewave.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_amrc_freewave', keyArgs] as const
}

export function getRepositorySearchTypeTypePointAmrcFreewaveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_amrc_freewave.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointAmrcFreewaveQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointAmrcFreewaveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_amrc_freewave.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointAmrcFreewave<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointAmrcFreewaveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_amrc_freewave.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointAmrcFreewaveQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointAmrcFreewave<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointAmrcFreewaveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_amrc_freewave.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointAmrcFreewaveQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointCzoQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_czo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_czo', keyArgs] as const
}

export function getRepositorySearchTypeTypePointCzoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_czo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointCzoQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointCzoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_czo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointCzo<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointCzoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_czo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointCzoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointCzo<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointCzoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_czo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointCzoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointGcnetQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_gcnet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_gcnet', keyArgs] as const
}

export function getRepositorySearchTypeTypePointGcnetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_gcnet.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointGcnetQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointGcnetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_gcnet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointGcnet<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointGcnetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_gcnet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointGcnetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointGcnet<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointGcnetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_gcnet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointGcnetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointGeomagIaga2002QueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_geomag_iaga2002.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_geomag_iaga2002', keyArgs] as const
}

export function getRepositorySearchTypeTypePointGeomagIaga2002QueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_geomag_iaga2002.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_geomag_iaga2002.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_geomag_iaga2002.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_geomag_iaga2002.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointGeomagIaga2002QueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointGeomagIaga2002QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_geomag_iaga2002.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointGeomagIaga2002<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_geomag_iaga2002.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_geomag_iaga2002.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_geomag_iaga2002.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointGeomagIaga2002QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_geomag_iaga2002.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointGeomagIaga2002QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointGeomagIaga2002<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_geomag_iaga2002.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_geomag_iaga2002.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_geomag_iaga2002.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointGeomagIaga2002QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_geomag_iaga2002.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointGeomagIaga2002QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointHydroWatermlQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_hydro_waterml.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_hydro_waterml', keyArgs] as const
}

export function getRepositorySearchTypeTypePointHydroWatermlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_hydro_waterml.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointHydroWatermlQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointHydroWatermlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_hydro_waterml.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointHydroWaterml<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointHydroWatermlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_hydro_waterml.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointHydroWatermlQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointHydroWaterml<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointHydroWatermlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_hydro_waterml.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointHydroWatermlQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_icebridge_atm_icessn', keyArgs] as const
}

export function getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.repository.search.type.type_point_icebridge_atm_icessn.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointIcebridgeAtmIcessn<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_icebridge_atm_icessn.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointIcebridgeAtmIcessn<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_icebridge_atm_icessn.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_icebridge_atm_qfit', keyArgs] as const
}

export function getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_icebridge_atm_qfit.get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointIcebridgeAtmQfit<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointIcebridgeAtmQfit<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryKey(
  options?: Parameters<
    typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repository',
    '/repository/search/type/type_point_icebridge_mccords_irmcr2',
    keyArgs,
  ] as const
}

export function getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.repository.search.type.type_point_icebridge_mccords_irmcr2.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryKey(
  options?: Parameters<
    typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repository',
    '/repository/search/type/type_point_icebridge_mccords_irmcr3',
    keyArgs,
  ] as const
}

export function getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.repository.search.type.type_point_icebridge_mccords_irmcr3.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointIcebridgeParisQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_icebridge_paris.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_icebridge_paris', keyArgs] as const
}

export function getRepositorySearchTypeTypePointIcebridgeParisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_paris.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_paris.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_icebridge_paris.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_paris.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeParisQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointIcebridgeParisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_icebridge_paris.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointIcebridgeParis<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_paris.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_paris.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_paris.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeParisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_icebridge_paris.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointIcebridgeParisQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointIcebridgeParis<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_paris.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_icebridge_paris.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_icebridge_paris.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeParisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_icebridge_paris.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointIcebridgeParisQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointIdvQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_idv.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_idv', keyArgs] as const
}

export function getRepositorySearchTypeTypePointIdvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_idv.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointIdvQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointIdvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_idv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointIdv<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointIdvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_idv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointIdvQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointIdv<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointIdvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_idv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointIdvQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointInlineQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_inline.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_inline', keyArgs] as const
}

export function getRepositorySearchTypeTypePointInlineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_inline.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointInlineQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointInlineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_inline.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointInline<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointInlineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_inline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointInlineQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointInline<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointInlineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_inline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointInlineQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointNcdcClimateQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ncdc_climate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ncdc_climate', keyArgs] as const
}

export function getRepositorySearchTypeTypePointNcdcClimateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_ncdc_climate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointNcdcClimateQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointNcdcClimateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_ncdc_climate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointNcdcClimate<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNcdcClimateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ncdc_climate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointNcdcClimateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointNcdcClimate<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNcdcClimateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ncdc_climate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointNcdcClimateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointNetcdfQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_netcdf.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_netcdf', keyArgs] as const
}

export function getRepositorySearchTypeTypePointNetcdfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_netcdf.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointNetcdfQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointNetcdfQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_netcdf.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointNetcdf<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNetcdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_netcdf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointNetcdfQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointNetcdf<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNetcdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_netcdf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointNetcdfQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointNoaaCarbonQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_noaa_carbon.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_noaa_carbon', keyArgs] as const
}

export function getRepositorySearchTypeTypePointNoaaCarbonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_noaa_carbon.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointNoaaCarbonQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointNoaaCarbonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_noaa_carbon.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointNoaaCarbon<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNoaaCarbonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_carbon.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointNoaaCarbonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointNoaaCarbon<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNoaaCarbonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_carbon.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointNoaaCarbonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointNoaaFlaskEventQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_noaa_flask_event.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_noaa_flask_event', keyArgs] as const
}

export function getRepositorySearchTypeTypePointNoaaFlaskEventQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_flask_event.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_noaa_flask_event.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_noaa_flask_event.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_flask_event.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointNoaaFlaskEventQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointNoaaFlaskEventQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_noaa_flask_event.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointNoaaFlaskEvent<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_flask_event.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_noaa_flask_event.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_flask_event.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNoaaFlaskEventQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_flask_event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointNoaaFlaskEventQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointNoaaFlaskEvent<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_flask_event.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_noaa_flask_event.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_flask_event.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNoaaFlaskEventQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_flask_event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointNoaaFlaskEventQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointNoaaFlaskMonthQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_noaa_flask_month.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_noaa_flask_month', keyArgs] as const
}

export function getRepositorySearchTypeTypePointNoaaFlaskMonthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_flask_month.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_noaa_flask_month.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_noaa_flask_month.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_flask_month.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointNoaaFlaskMonthQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointNoaaFlaskMonthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_noaa_flask_month.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointNoaaFlaskMonth<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_flask_month.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_noaa_flask_month.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_flask_month.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNoaaFlaskMonthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_flask_month.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointNoaaFlaskMonthQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointNoaaFlaskMonth<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_flask_month.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_noaa_flask_month.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_flask_month.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNoaaFlaskMonthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_flask_month.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointNoaaFlaskMonthQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointNoaaMadisQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_noaa_madis.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_noaa_madis', keyArgs] as const
}

export function getRepositorySearchTypeTypePointNoaaMadisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_noaa_madis.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointNoaaMadisQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointNoaaMadisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_noaa_madis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointNoaaMadis<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNoaaMadisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_madis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointNoaaMadisQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointNoaaMadis<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNoaaMadisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_madis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointNoaaMadisQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointNoaaTowerQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_noaa_tower.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_noaa_tower', keyArgs] as const
}

export function getRepositorySearchTypeTypePointNoaaTowerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_noaa_tower.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointNoaaTowerQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointNoaaTowerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_noaa_tower.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointNoaaTower<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNoaaTowerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_tower.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointNoaaTowerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointNoaaTower<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointNoaaTowerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_tower.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointNoaaTowerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointOceanCnvQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_cnv.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ocean_cnv', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOceanCnvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_ocean_cnv.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointOceanCnvQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointOceanCnvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_ocean_cnv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointOceanCnv<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanCnvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_cnv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointOceanCnvQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointOceanCnv<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanCnvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_cnv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointOceanCnvQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ocean_csv_sado_TTS', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_ocean_csv_sado_TTS.get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointOceanCsvSadoTTS<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointOceanCsvSadoTTS<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ocean_csv_sado_meteo', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.repository.search.type.type_point_ocean_csv_sado_meteo.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointOceanCsvSadoMeteo<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointOceanCsvSadoMeteo<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryKey(
  options?: Parameters<
    typeof client.repository.search.type.type_point_ocean_csv_sado_position.get
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repository',
    '/repository/search/type/type_point_ocean_csv_sado_position',
    keyArgs,
  ] as const
}

export function getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_position.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_position.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    typeof client.repository.search.type.type_point_ocean_csv_sado_position.get
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_position.get>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.repository.search.type.type_point_ocean_csv_sado_position.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointOceanCsvSadoPosition<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_position.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_position.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_position.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_ocean_csv_sado_position.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointOceanCsvSadoPosition<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_position.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_position.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_position.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_ocean_csv_sado_position.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointOceanNetcdfGliderQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ocean_netcdf_glider', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOceanNetcdfGliderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointOceanNetcdfGliderQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointOceanNetcdfGliderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.repository.search.type.type_point_ocean_netcdf_glider.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointOceanNetcdfGlider<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanNetcdfGliderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointOceanNetcdfGliderQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointOceanNetcdfGlider<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanNetcdfGliderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointOceanNetcdfGliderQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointOceanNetcdfTrackQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ocean_netcdf_track', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOceanNetcdfTrackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointOceanNetcdfTrackQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointOceanNetcdfTrackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_ocean_netcdf_track.get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointOceanNetcdfTrack<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanNetcdfTrackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointOceanNetcdfTrackQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointOceanNetcdfTrack<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanNetcdfTrackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointOceanNetcdfTrackQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointOceanOoiDmgxQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ocean_ooi_dmgx', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOceanOoiDmgxQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointOceanOoiDmgxQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointOceanOoiDmgxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_ocean_ooi_dmgx.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointOceanOoiDmgx<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanOoiDmgxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointOceanOoiDmgxQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointOceanOoiDmgx<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOceanOoiDmgxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointOceanOoiDmgxQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointOpenaqQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_openaq.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_openaq', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOpenaqQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_openaq.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointOpenaqQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointOpenaqQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_openaq.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointOpenaq<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOpenaqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_openaq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointOpenaqQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointOpenaq<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointOpenaqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_openaq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointOpenaqQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryKey(
  options?: Parameters<
    typeof client.repository.search.type.type_point_pbo_position_time_series.get
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repository',
    '/repository/search/type/type_point_pbo_position_time_series',
    keyArgs,
  ] as const
}

export function getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_pbo_position_time_series.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_pbo_position_time_series.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    typeof client.repository.search.type.type_point_pbo_position_time_series.get
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.repository.search.type.type_point_pbo_position_time_series.get>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.repository.search.type.type_point_pbo_position_time_series.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointPboPositionTimeSeries<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_pbo_position_time_series.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_pbo_position_time_series.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_pbo_position_time_series.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_pbo_position_time_series.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointPboPositionTimeSeries<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_pbo_position_time_series.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_pbo_position_time_series.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_point_pbo_position_time_series.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_pbo_position_time_series.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointSimpleRecordsQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_simple_records.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_simple_records', keyArgs] as const
}

export function getRepositorySearchTypeTypePointSimpleRecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_simple_records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_simple_records.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_simple_records.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_simple_records.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointSimpleRecordsQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointSimpleRecordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_simple_records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointSimpleRecords<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_simple_records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_simple_records.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_simple_records.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointSimpleRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_simple_records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointSimpleRecordsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointSimpleRecords<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_simple_records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_point_simple_records.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_simple_records.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointSimpleRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_simple_records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointSimpleRecordsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointSnotelQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_snotel.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_snotel', keyArgs] as const
}

export function getRepositorySearchTypeTypePointSnotelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_snotel.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointSnotelQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointSnotelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_snotel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointSnotel<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointSnotelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_snotel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointSnotelQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointSnotel<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointSnotelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_snotel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointSnotelQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointTextQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_text.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_text', keyArgs] as const
}

export function getRepositorySearchTypeTypePointTextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_text.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointTextQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointTextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_text.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointText<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_text.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointTextQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointText<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_text.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointTextQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePointWsbbGgpQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_wsbb_ggp.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_wsbb_ggp', keyArgs] as const
}

export function getRepositorySearchTypeTypePointWsbbGgpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_point_wsbb_ggp.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePointWsbbGgpQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePointWsbbGgpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_point_wsbb_ggp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePointWsbbGgp<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointWsbbGgpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_wsbb_ggp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePointWsbbGgpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePointWsbbGgp<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePointWsbbGgpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_wsbb_ggp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePointWsbbGgpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_psd_monthly_climate_index.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_psd_monthly_climate_index', keyArgs] as const
}

export function getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_psd_monthly_climate_index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_psd_monthly_climate_index.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<typeof client.repository.search.type.type_psd_monthly_climate_index.get>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_psd_monthly_climate_index.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.repository.search.type.type_psd_monthly_climate_index.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypePsdMonthlyClimateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_psd_monthly_climate_index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_psd_monthly_climate_index.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_psd_monthly_climate_index.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_psd_monthly_climate_index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypePsdMonthlyClimateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_psd_monthly_climate_index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.repository.search.type.type_psd_monthly_climate_index.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.repository.search.type.type_psd_monthly_climate_index.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_psd_monthly_climate_index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeQuandlSeriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_quandl_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_quandl_series', keyArgs] as const
}

export function getRepositorySearchTypeTypeQuandlSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_quandl_series.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeQuandlSeriesQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeQuandlSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_quandl_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeQuandlSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeQuandlSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_quandl_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeQuandlSeriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeQuandlSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeQuandlSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_quandl_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeQuandlSeriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeServiceGroupQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_service_group.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_service_group', keyArgs] as const
}

export function getRepositorySearchTypeTypeServiceGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_service_group.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeServiceGroupQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeServiceGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_service_group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeServiceGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeServiceGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_service_group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeServiceGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeServiceGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeServiceGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_service_group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeServiceGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeServiceLinkQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_service_link.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_service_link', keyArgs] as const
}

export function getRepositorySearchTypeTypeServiceLinkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_service_link.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeServiceLinkQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeServiceLinkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_service_link.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeServiceLink<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeServiceLinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_service_link.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeServiceLinkQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeServiceLink<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeServiceLinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_service_link.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeServiceLinkQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeSocrataSeriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_socrata_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_socrata_series', keyArgs] as const
}

export function getRepositorySearchTypeTypeSocrataSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_socrata_series.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeSocrataSeriesQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeSocrataSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_socrata_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeSocrataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeSocrataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_socrata_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeSocrataSeriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeSocrataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeSocrataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_socrata_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeSocrataSeriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeSoundingCodQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_sounding_cod.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_sounding_cod', keyArgs] as const
}

export function getRepositorySearchTypeTypeSoundingCodQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_sounding_cod.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeSoundingCodQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeSoundingCodQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_sounding_cod.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeSoundingCod<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeSoundingCodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_sounding_cod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeSoundingCodQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeSoundingCod<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeSoundingCodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_sounding_cod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeSoundingCodQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeSoundingFrdQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_sounding_frd.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_sounding_frd', keyArgs] as const
}

export function getRepositorySearchTypeTypeSoundingFrdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_sounding_frd.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeSoundingFrdQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeSoundingFrdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_sounding_frd.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeSoundingFrd<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeSoundingFrdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_sounding_frd.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeSoundingFrdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeSoundingFrd<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeSoundingFrdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_sounding_frd.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeSoundingFrdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeSoundingGsdQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_sounding_gsd.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_sounding_gsd', keyArgs] as const
}

export function getRepositorySearchTypeTypeSoundingGsdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_sounding_gsd.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeSoundingGsdQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeSoundingGsdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_sounding_gsd.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeSoundingGsd<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeSoundingGsdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_sounding_gsd.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeSoundingGsdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeSoundingGsd<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeSoundingGsdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_sounding_gsd.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeSoundingGsdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeSoundingWyomingQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_sounding_wyoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_sounding_wyoming', keyArgs] as const
}

export function getRepositorySearchTypeTypeSoundingWyomingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_sounding_wyoming.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeSoundingWyomingQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeSoundingWyomingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_sounding_wyoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeSoundingWyoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeSoundingWyomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_sounding_wyoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeSoundingWyomingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeSoundingWyoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeSoundingWyomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_sounding_wyoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeSoundingWyomingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeTmyQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_tmy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_tmy', keyArgs] as const
}

export function getRepositorySearchTypeTypeTmyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_tmy.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeTmyQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeTmyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_tmy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeTmy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeTmyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_tmy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeTmyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeTmy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeTmyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_tmy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeTmyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeTweetQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_tweet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_tweet', keyArgs] as const
}

export function getRepositorySearchTypeTypeTweetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_tweet.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeTweetQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeTweetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_tweet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeTweet<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeTweetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_tweet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeTweetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeTweet<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeTweetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_tweet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeTweetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeUsgsGaugeQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_usgs_gauge.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_usgs_gauge', keyArgs] as const
}

export function getRepositorySearchTypeTypeUsgsGaugeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_usgs_gauge.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeUsgsGaugeQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeUsgsGaugeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_usgs_gauge.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeUsgsGauge<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeUsgsGaugeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_usgs_gauge.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeUsgsGaugeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeUsgsGauge<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeUsgsGaugeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_usgs_gauge.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeUsgsGaugeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeVirtualQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_virtual.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_virtual', keyArgs] as const
}

export function getRepositorySearchTypeTypeVirtualQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_virtual.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeVirtualQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeVirtualQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_virtual.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeVirtual<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeVirtualQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_virtual.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeVirtualQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeVirtual<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeVirtualQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_virtual.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeVirtualQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeWmsCapabilitiesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_wms_capabilities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_wms_capabilities', keyArgs] as const
}

export function getRepositorySearchTypeTypeWmsCapabilitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_wms_capabilities.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeWmsCapabilitiesQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeWmsCapabilitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_wms_capabilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeWmsCapabilities<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeWmsCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_wms_capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeWmsCapabilitiesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeWmsCapabilities<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeWmsCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_wms_capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeWmsCapabilitiesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeTypeWmsLayerQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_wms_layer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_wms_layer', keyArgs] as const
}

export function getRepositorySearchTypeTypeWmsLayerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.type_wms_layer.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeTypeWmsLayerQueryKey>
  >({
    queryKey: getRepositorySearchTypeTypeWmsLayerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.type_wms_layer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeTypeWmsLayer<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeWmsLayerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_wms_layer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeTypeWmsLayerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeTypeWmsLayer<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeTypeWmsLayerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_wms_layer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeTypeWmsLayerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeUfoSightingsQueryKey(
  options?: Parameters<typeof client.repository.search.type.ufo_sightings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/ufo_sightings', keyArgs] as const
}

export function getRepositorySearchTypeUfoSightingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.ufo_sightings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeUfoSightingsQueryKey>
  >({
    queryKey: getRepositorySearchTypeUfoSightingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.ufo_sightings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeUfoSightings<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeUfoSightingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.ufo_sightings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeUfoSightingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeUfoSightings<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeUfoSightingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.ufo_sightings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeUfoSightingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeUsPlacesQueryKey(
  options?: Parameters<typeof client.repository.search.type.us_places.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/us_places', keyArgs] as const
}

export function getRepositorySearchTypeUsPlacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.us_places.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeUsPlacesQueryKey>
  >({
    queryKey: getRepositorySearchTypeUsPlacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.us_places.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeUsPlaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeUsPlacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.us_places.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeUsPlacesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeUsPlaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeUsPlacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.us_places.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeUsPlacesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeVoteYesnoQueryKey(
  options?: Parameters<typeof client.repository.search.type.vote_yesno.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/vote_yesno', keyArgs] as const
}

export function getRepositorySearchTypeVoteYesnoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.vote_yesno.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeVoteYesnoQueryKey>
  >({
    queryKey: getRepositorySearchTypeVoteYesnoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.vote_yesno.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeVoteYesno<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeVoteYesnoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.vote_yesno.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeVoteYesnoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeVoteYesno<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeVoteYesnoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.vote_yesno.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeVoteYesnoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositorySearchTypeWeblogQueryKey(
  options?: Parameters<typeof client.repository.search.type.weblog.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/weblog', keyArgs] as const
}

export function getRepositorySearchTypeWeblogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.weblog.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeWeblogQueryKey>
  >({
    queryKey: getRepositorySearchTypeWeblogQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.weblog.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeWeblog<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeWeblogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.weblog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositorySearchTypeWeblogQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeWeblog<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeWeblogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.weblog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositorySearchTypeWeblogQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRepositorySearchTypeWikipageQueryKey(
  options?: Parameters<typeof client.repository.search.type.wikipage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/wikipage', keyArgs] as const
}

export function getRepositorySearchTypeWikipageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.repository.search.type.wikipage.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositorySearchTypeWikipageQueryKey>
  >({
    queryKey: getRepositorySearchTypeWikipageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repository.search.type.wikipage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositorySearchTypeWikipage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeWikipageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.wikipage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositorySearchTypeWikipageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositorySearchTypeWikipage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositorySearchTypeWikipageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.wikipage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositorySearchTypeWikipageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
