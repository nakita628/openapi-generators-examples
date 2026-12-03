import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createRepositoryEntryShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.entry.show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.repository.entry.show.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.entry.show.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositoryEntryShowQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.repository.entry.show.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRepositoryEntryShowQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchType2017BoulderElectionExpenditures<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchType2017BoulderElectionExpendituresQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeAny<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.any.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.any.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.any.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeAnyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.any.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeAnyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeBeforeafter<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBeforeafterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.beforeafter.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBeforeafterQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBiblio<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBiblioQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.biblio.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeBiblioQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeBioDicom<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioDicomQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_dicom.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioDicomQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioDicomTest<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioDicomTestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_dicom_test.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioDicomTestQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioFasta<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioFastaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_fasta.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioFastaQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioFastq<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioFastqQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_fastq.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioFastqQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioHmmerIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioHmmerIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_hmmer_index.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioHmmerIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioOmeTiff<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioOmeTiffQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ome_tiff.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioOmeTiffQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioOntologyAssay<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioOntologyAssayQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_assay.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioOntologyAssayQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioOntologyCohort<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioOntologyCohortQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_cohort.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioOntologyCohortQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioOntologyPerson<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioOntologyPersonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_person.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioOntologyPersonQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioOntologySample<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioOntologySampleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_sample.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioOntologySampleQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioOntologySeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioOntologySeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_series.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioOntologySeriesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioOntologyStudy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioOntologyStudyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_ontology_study.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioOntologyStudyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioSam<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioSamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_sam.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeBioSamQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeBioSfPdb<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioSfPdbQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_sf_pdb.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioSfPdbQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioSra<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioSraQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_sra.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeBioSraQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeBioStockholm<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioStockholmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_stockholm.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioStockholmQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBioTaxonomy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBioTaxonomyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_taxonomy.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBioTaxonomyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBlogentry<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBlogentryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.blogentry.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBlogentryQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBolderRentalHousing<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBolderRentalHousingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bolder_rental_housing.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBolderRentalHousingQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBookmarks<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBookmarksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bookmarks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBookmarksQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBostonCrime<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBostonCrimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boston_crime.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBostonCrimeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBoulder2017ElectionContributions<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                typeof client.repository.search.type.boulder_2017_election_contributions.get
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBoulder2017ElectionContributionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.boulder_2017_election_contributions.get
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBoulder2017ElectionContributionsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBoulderCampaignContributions<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.boulder_campaign_contributions.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBoulderCampaignContributionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_campaign_contributions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBoulderCampaignContributionsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBoulderConsultingServices<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.boulder_consulting_services.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBoulderConsultingServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_consulting_services.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBoulderConsultingServicesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBoulderCountyVoterDetails<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.boulder_county_voter_details.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBoulderCountyVoterDetailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_county_voter_details.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBoulderCountyVoterDetailsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBoulderCrimes<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBoulderCrimesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_crimes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBoulderCrimesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBoulderEmails<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBoulderEmailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_emails.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBoulderEmailsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeBoulderEmployeeSalaries<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.boulder_employee_salaries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeBoulderEmployeeSalariesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.boulder_employee_salaries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeBoulderEmployeeSalariesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeCalendar<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeCalendarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.calendar.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeCalendarQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeCampaignDonors<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeCampaignDonorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.campaign_donors.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeCampaignDonorsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeCampaignExpenditures<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeCampaignExpendituresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.campaign_expenditures.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeCampaignExpendituresQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeCataloglink<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeCataloglinkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.cataloglink.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeCataloglinkQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeCdmGrid<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeCdmGridQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.cdm_grid.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeCdmGridQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeChatroom<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeChatroomQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.chatroom.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeChatroomQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeColoradoWaterRights<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeColoradoWaterRightsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.colorado_water_rights.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeColoradoWaterRightsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeCommitteeDonations<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeCommitteeDonationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.committee_donations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeCommitteeDonationsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeCommunityDatahub<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeCommunityDatahubQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.community_datahub.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeCommunityDatahubQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeCommunityResource<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeCommunityResourceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.community_resource.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeCommunityResourceQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeConstructionPermits<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeConstructionPermitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.construction_permits.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeConstructionPermitsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeContact<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.contact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.contact.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.contact.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeContactQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.contact.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeContactQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeDbCoIndicators<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeDbCoIndicatorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.db_co_indicators.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeDbCoIndicatorsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeEarthSatelliteLandsat<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeEarthSatelliteLandsatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.earth_satellite_landsat.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeEarthSatelliteLandsatQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeFaq<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.faq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.faq.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.faq.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeFaqQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.faq.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeFaqQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeFecPacs<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeFecPacsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.fec_pacs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeFecPacsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeFeccandidates<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeFeccandidatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.feccandidates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeFeccandidatesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeFeed<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.feed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.feed.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.feed.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeFeedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.feed.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeFeedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeFile<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.file.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.file.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.file.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.file.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeFileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeFitsData<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeFitsDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.fits_data.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeFitsDataQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeFtp<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeFtpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.ftp.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeFtpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeGadgetsCountdown<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGadgetsCountdownQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gadgets_countdown.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeGadgetsCountdownQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeGadgetsStock<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGadgetsStockQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gadgets_stock.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeGadgetsStockQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeGadgetsWeather<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGadgetsWeatherQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gadgets_weather.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeGadgetsWeatherQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeGazeteerCensusTracts<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGazeteerCensusTractsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gazeteer_census_tracts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeGazeteerCensusTractsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeGazeteerCounties<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGazeteerCountiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gazeteer_counties.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeGazeteerCountiesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeGeoGeojson<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGeoGeojsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_geojson.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeGeoGeojsonQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeGeoGeotiff<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGeoGeotiffQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_geotiff.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeGeoGeotiffQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeGeoGpx<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGeoGpxQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_gpx.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeGeoGpxQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeGeoHdf5<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGeoHdf5QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_hdf5.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeGeoHdf5QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeGeoKml<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGeoKmlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_kml.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeGeoKmlQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeGeoShapefile<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGeoShapefileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_shapefile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeGeoShapefileQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeGeoShapefileFips<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGeoShapefileFipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_shapefile_fips.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeGeoShapefileFipsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeGlossary<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGlossaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.glossary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeGlossaryQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeGridaggregation<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGridaggregationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.gridaggregation.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeGridaggregationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.group.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.group.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.group.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeHipchatGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeHipchatGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.hipchat_group.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeHipchatGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeHomepage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeHomepageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.homepage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeHomepageQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeIncident<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.incident.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.incident.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.incident.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeIncidentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.incident.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeIncidentQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeJeopardy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeJeopardyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.jeopardy.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeJeopardyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeLatlonimage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeLatlonimageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.latlonimage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeLatlonimageQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeLidarCollection<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeLidarCollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.lidar_collection.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeLidarCollectionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeLidarLas<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeLidarLasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.lidar_las.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeLidarLasQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeLidarLvis<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeLidarLvisQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.lidar_lvis.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeLidarLvisQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeLink<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.link.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.link.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.link.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeLinkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.link.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeLinkQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeLocalfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeLocalfilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.localfiles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeLocalfilesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeLocations<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.locations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.locations.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.locations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.locations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeLocationsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeMapGooglemap<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeMapGooglemapQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.map_googlemap.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeMapGooglemapQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeMediaAudiofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeMediaAudiofileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_audiofile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeMediaAudiofileQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeMediaImageloop<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeMediaImageloopQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_imageloop.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeMediaImageloopQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeMediaPhotoalbum<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeMediaPhotoalbumQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_photoalbum.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeMediaPhotoalbumQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeMediaVideoChannel<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeMediaVideoChannelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_video_channel.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeMediaVideoChannelQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeMediaVideoQuicktime<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeMediaVideoQuicktimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_video_quicktime.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeMediaVideoQuicktimeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeMediaYoutubevideo<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeMediaYoutubevideoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.media_youtubevideo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeMediaYoutubevideoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeNotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.notes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeNotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.notes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeNotesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeNotesJsonfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeNotesJsonfileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.notes_jsonfile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeNotesJsonfileQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeNotesNote<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeNotesNoteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.notes_note.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeNotesNoteQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeNotesNotebook<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeNotesNotebookQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.notes_notebook.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeNotesNotebookQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeNwsfeed<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeNwsfeedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.nwsfeed.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeNwsfeedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeOpendaplink<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeOpendaplinkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.opendaplink.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeOpendaplinkQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeOwlClass<
  TData = Extract<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeOwlClassQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.repository.search.type)['owl.class']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeOwlClassQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeOwlOntology<
  TData = Extract<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeOwlOntologyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.repository.search.type)['owl.ontology']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeOwlOntologyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypePasteitentry<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypePasteitentryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.pasteitentry.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypePasteitentryQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypePointText<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypePointTextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.point_text.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypePointTextQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypePoliceStopData<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypePoliceStopDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.police_stop_data.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypePoliceStopDataQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypePoll<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.poll.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.poll.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.poll.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypePollQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.poll.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypePollQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeProjectCampaign<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectCampaignQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_campaign.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectCampaignQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectCasestudy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectCasestudyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_casestudy.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectCasestudyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectContribution<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectContributionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_contribution.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectContributionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectDataformat<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectDataformatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_dataformat.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectDataformatQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectDataset<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectDatasetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_dataset.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectDatasetQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectDeployment<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectDeploymentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_deployment.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectDeploymentQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectExperiment<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectExperimentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_experiment.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectExperimentQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectFieldnote<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectFieldnoteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_fieldnote.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectFieldnoteQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectGpsControlpoints<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_gps_controlpoints.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectGpsControlpointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_gps_controlpoints.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectGpsControlpointsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectGpsRaw<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectGpsRawQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_gps_raw.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectGpsRawQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectGpsRinex<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectGpsRinexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_gps_rinex.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectGpsRinexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectInstrument<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectInstrumentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_instrument.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectInstrumentQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectLearningResource<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_learning_resource.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectLearningResourceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_learning_resource.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectLearningResourceQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectMeeting<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectMeetingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_meeting.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectMeetingQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectOrganization<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectOrganizationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_organization.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectOrganizationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectProgram<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectProgramQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_program.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectProgramQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectProject<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectProjectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_project.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectProjectQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectService<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectServiceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_service.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectServiceQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectSite<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectSiteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_site.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectSiteQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectSoftwarepackage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectSoftwarepackageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_softwarepackage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectSoftwarepackageQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectStandardName<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectStandardNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_standard_name.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectStandardNameQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectSurveylocation<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectSurveylocationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_surveylocation.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectSurveylocationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectTerm<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectTermQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_term.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectTermQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectVisit<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectVisitQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_visit.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectVisitQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeProjectVocabulary<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeProjectVocabularyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.project_vocabulary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeProjectVocabularyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypePropertySales<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypePropertySalesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.property_sales.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypePropertySalesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypePropertydb<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypePropertydbQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.propertydb.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypePropertydbQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypePythonNotebook<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypePythonNotebookQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.python_notebook.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypePythonNotebookQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeSlackTeam<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeSlackTeamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.slack_team.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeSlackTeamQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeStatusboard<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeStatusboardQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.statusboard.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeStatusboardQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeSunrisesunset<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeSunrisesunsetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.sunrisesunset.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeSunrisesunsetQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTasks<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.tasks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeTasksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeTmdbmovies<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTmdbmoviesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.tmdbmovies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTmdbmoviesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTodo<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.todo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.todo.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.todo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTodoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.todo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeTodoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeTripEvent<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTripEventQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_event.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTripEventQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTripFlight<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTripFlightQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_flight.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTripFlightQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTripHotel<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTripHotelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_hotel.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTripHotelQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTripReport<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTripReportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_report.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTripReportQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTripTrip<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTripTripQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.trip_trip.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTripTripQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeAwcMetar<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeAwcMetarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_awc_metar.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeAwcMetarQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeBizStockseries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeBizStockseriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_biz_stockseries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeBizStockseriesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeBlsSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeBlsSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_bls_series.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeBlsSeriesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeBlsSurvey<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeBlsSurveyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_bls_survey.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeBlsSurveyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeCensusAcs<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeCensusAcsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_census_acs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeCensusAcsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeDaymet<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeDaymetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_daymet.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeDaymetQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeDbTable<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeDbTableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_db_table.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeDbTableQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeDocumentCsv<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeDocumentCsvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_csv.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeDocumentCsvQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeDocumentDoc<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeDocumentDocQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_doc.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeDocumentDocQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeDocumentHtml<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeDocumentHtmlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_html.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeDocumentHtmlQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeDocumentPdf<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeDocumentPdfQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_pdf.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeDocumentPdfQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeDocumentPpt<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeDocumentPptQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_ppt.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeDocumentPptQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeDocumentXls<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeDocumentXlsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_document_xls.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeDocumentXlsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeDrilsdownCasestudy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeDrilsdownCasestudyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_drilsdown_casestudy.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeDrilsdownCasestudyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeEdgarFiling<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeEdgarFilingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_edgar_filing.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeEdgarFilingQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeEiaCategory<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeEiaCategoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_eia_category.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeEiaCategoryQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeEiaSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeEiaSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_eia_series.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeEiaSeriesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeEsriFeatureserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeEsriFeatureserverQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_featureserver.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeEsriFeatureserverQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeEsriGeometryserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeEsriGeometryserverQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_geometryserver.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeEsriGeometryserverQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeEsriGpserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeEsriGpserverQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_gpserver.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeEsriGpserverQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeEsriImageserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeEsriImageserverQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_imageserver.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeEsriImageserverQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeEsriLayer<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeEsriLayerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_layer.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeEsriLayerQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeEsriMapserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeEsriMapserverQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_mapserver.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeEsriMapserverQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeEsriRestfolder<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeEsriRestfolderQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_restfolder.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeEsriRestfolderQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeEsriRestserver<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeEsriRestserverQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_restserver.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeEsriRestserverQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeEsriRestservice<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeEsriRestserviceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_esri_restservice.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeEsriRestserviceQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeExtremes<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeExtremesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_extremes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeExtremesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeFredCategory<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeFredCategoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_fred_category.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeFredCategoryQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeFredSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeFredSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_fred_series.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeFredSeriesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeGtfsAgency<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeGtfsAgencyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_agency.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeGtfsAgencyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeGtfsRoute<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeGtfsRouteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_route.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeGtfsRouteQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeGtfsRoutes<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeGtfsRoutesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_routes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeGtfsRoutesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeGtfsStop<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeGtfsStopQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_stop.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeGtfsStopQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeGtfsStops<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeGtfsStopsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_stops.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeGtfsStopsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeGtfsTrip<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeGtfsTripQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_gtfs_trip.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeGtfsTripQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeHazarddata<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeHazarddataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_hazarddata.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeHazarddataQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeHydroColorado<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeHydroColoradoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_hydro_colorado.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeHydroColoradoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeIdvBundle<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeIdvBundleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_idv_bundle.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeIdvBundleQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeImage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeImageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_image.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeImageQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeImageAirport<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeImageAirportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_image_airport.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeImageAirportQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeImageWebcam<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeImageWebcamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_image_webcam.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeImageWebcamQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeMb<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeMbQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_mb.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeTypeMbQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeTypeMbCollection<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeMbCollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_mb_collection.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeMbCollectionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeMbPointBasic<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeMbPointBasicQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_mb_point_basic.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeMbPointBasicQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeMetametaDictionary<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeMetametaDictionaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_metameta_dictionary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeMetametaDictionaryQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeMetametaField<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeMetametaFieldQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_metameta_field.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeMetametaFieldQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeNasaames<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeNasaamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_nasaames.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeNasaamesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeNcss<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeNcssQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_ncss.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeNcssQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeNitf<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeNitfQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_nitf.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeNitfQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointAmerifluxLevel2<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ameriflux_level2.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointAmerifluxLevel2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ameriflux_level2.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointAmerifluxLevel2QueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointAmrcFinal<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointAmrcFinalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_amrc_final.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointAmrcFinalQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointAmrcFreewave<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointAmrcFreewaveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_amrc_freewave.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointAmrcFreewaveQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointCzo<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointCzoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_czo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointCzoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointGcnet<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointGcnetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_gcnet.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointGcnetQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointGeomagIaga2002<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_geomag_iaga2002.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointGeomagIaga2002QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_geomag_iaga2002.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointGeomagIaga2002QueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointHydroWaterml<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointHydroWatermlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_hydro_waterml.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointHydroWatermlQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointIcebridgeAtmIcessn<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_icebridge_atm_icessn.get
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointIcebridgeAtmQfit<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointIcebridgeParis<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_icebridge_paris.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeParisQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_icebridge_paris.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointIcebridgeParisQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointIdv<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointIdvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_idv.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointIdvQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointInline<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointInlineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_inline.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointInlineQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointNcdcClimate<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointNcdcClimateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ncdc_climate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointNcdcClimateQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointNetcdf<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointNetcdfQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_netcdf.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointNetcdfQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointNoaaCarbon<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointNoaaCarbonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_carbon.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointNoaaCarbonQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointNoaaFlaskEvent<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_noaa_flask_event.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointNoaaFlaskEventQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_flask_event.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointNoaaFlaskEventQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointNoaaFlaskMonth<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_noaa_flask_month.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointNoaaFlaskMonthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_flask_month.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointNoaaFlaskMonthQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointNoaaMadis<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointNoaaMadisQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_madis.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointNoaaMadisQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointNoaaTower<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointNoaaTowerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_noaa_tower.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointNoaaTowerQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointOceanCnv<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointOceanCnvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_cnv.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointOceanCnvQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointOceanCsvSadoTTS<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointOceanCsvSadoMeteo<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointOceanCsvSadoPosition<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                typeof client.repository.search.type.type_point_ocean_csv_sado_position.get
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_ocean_csv_sado_position.get
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointOceanNetcdfGlider<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointOceanNetcdfGliderQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointOceanNetcdfGliderQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointOceanNetcdfTrack<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointOceanNetcdfTrackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointOceanNetcdfTrackQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointOceanOoiDmgx<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointOceanOoiDmgxQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointOceanOoiDmgxQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointOpenaq<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointOpenaqQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_openaq.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointOpenaqQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointPboPositionTimeSeries<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                typeof client.repository.search.type.type_point_pbo_position_time_series.get
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.repository.search.type.type_point_pbo_position_time_series.get
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointSimpleRecords<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_simple_records.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointSimpleRecordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_simple_records.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointSimpleRecordsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointSnotel<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointSnotelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_snotel.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointSnotelQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointText<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointTextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_text.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointTextQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePointWsbbGgp<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePointWsbbGgpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_point_wsbb_ggp.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePointWsbbGgpQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypePsdMonthlyClimateIndex<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_psd_monthly_climate_index.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_psd_monthly_climate_index.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeQuandlSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeQuandlSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_quandl_series.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeQuandlSeriesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeServiceGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeServiceGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_service_group.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeServiceGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeServiceLink<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeServiceLinkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_service_link.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeServiceLinkQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeSocrataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeSocrataSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_socrata_series.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeSocrataSeriesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeSoundingCod<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeSoundingCodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_sounding_cod.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeSoundingCodQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeSoundingFrd<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeSoundingFrdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_sounding_frd.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeSoundingFrdQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeSoundingGsd<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeSoundingGsdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_sounding_gsd.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeSoundingGsdQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeSoundingWyoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeSoundingWyomingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_sounding_wyoming.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeSoundingWyomingQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeTmy<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeTmyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_tmy.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeTypeTmyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeTypeTweet<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeTweetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_tweet.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeTweetQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeUsgsGauge<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeUsgsGaugeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_usgs_gauge.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeUsgsGaugeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeVirtual<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeVirtualQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_virtual.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeVirtualQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeWmsCapabilities<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeWmsCapabilitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_wms_capabilities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeWmsCapabilitiesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeTypeWmsLayer<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeTypeWmsLayerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_wms_layer.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeTypeWmsLayerQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeUfoSightings<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeUfoSightingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.ufo_sightings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeUfoSightingsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeUsPlaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeUsPlacesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.us_places.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeUsPlacesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeVoteYesno<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeVoteYesnoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.vote_yesno.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeVoteYesnoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRepositorySearchTypeWeblog<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeWeblogQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.weblog.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositorySearchTypeWeblogQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRepositorySearchTypeWikipage<
  TData = Extract<
    Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRepositorySearchTypeWikipageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.wikipage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositorySearchTypeWikipageQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}
