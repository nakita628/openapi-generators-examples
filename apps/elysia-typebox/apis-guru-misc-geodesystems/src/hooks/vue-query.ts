import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getRepositoryEntryShowQueryOptions(
  options: Parameters<typeof client.repository.entry.show.get>[0],
) {
  return {
    queryKey: getRepositoryEntryShowQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.entry.show.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.entry.show.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.entry.show.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoryEntryShowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.repository.entry.show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositoryEntryShowQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.entry.show.get({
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

export function getRepositorySearchType2017BoulderElectionExpendituresQueryOptions(
  options?: Parameters<
    (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
  >[0],
) {
  return {
    queryKey: getRepositorySearchType2017BoulderElectionExpendituresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type[
        '2017_boulder_election_expenditures'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.repository.search.type)['2017_boulder_election_expenditures']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchType2017BoulderElectionExpendituresQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchType2017BoulderElectionExpendituresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type[
          '2017_boulder_election_expenditures'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getRepositorySearchTypeAnyQueryOptions(
  options?: Parameters<typeof client.repository.search.type.any.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeAnyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.any.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.any.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.any.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeAnyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.any.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeAnyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.any.get({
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

export function getRepositorySearchTypeBeforeafterQueryKey(
  options?: Parameters<typeof client.repository.search.type.beforeafter.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/beforeafter', keyArgs] as const
}

export function getRepositorySearchTypeBeforeafterQueryOptions(
  options?: Parameters<typeof client.repository.search.type.beforeafter.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBeforeafterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.beforeafter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.beforeafter.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBeforeafterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBeforeafterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.beforeafter.get({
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

export function getRepositorySearchTypeBiblioQueryKey(
  options?: Parameters<typeof client.repository.search.type.biblio.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/biblio', keyArgs] as const
}

export function getRepositorySearchTypeBiblioQueryOptions(
  options?: Parameters<typeof client.repository.search.type.biblio.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBiblioQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.biblio.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.biblio.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBiblioQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.biblio.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeBiblioQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.biblio.get({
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

export function getRepositorySearchTypeBioDicomQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_dicom.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_dicom', keyArgs] as const
}

export function getRepositorySearchTypeBioDicomQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_dicom.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioDicomQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_dicom.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_dicom.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioDicomQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioDicomQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_dicom.get({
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

export function getRepositorySearchTypeBioDicomTestQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_dicom_test.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_dicom_test', keyArgs] as const
}

export function getRepositorySearchTypeBioDicomTestQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_dicom_test.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioDicomTestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_dicom_test.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_dicom_test.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioDicomTestQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioDicomTestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_dicom_test.get({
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

export function getRepositorySearchTypeBioFastaQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_fasta.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_fasta', keyArgs] as const
}

export function getRepositorySearchTypeBioFastaQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_fasta.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioFastaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_fasta.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_fasta.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioFastaQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioFastaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_fasta.get({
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

export function getRepositorySearchTypeBioFastqQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_fastq.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_fastq', keyArgs] as const
}

export function getRepositorySearchTypeBioFastqQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_fastq.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioFastqQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_fastq.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_fastq.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioFastqQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioFastqQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_fastq.get({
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

export function getRepositorySearchTypeBioHmmerIndexQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_hmmer_index.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_hmmer_index', keyArgs] as const
}

export function getRepositorySearchTypeBioHmmerIndexQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_hmmer_index.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioHmmerIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_hmmer_index.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_hmmer_index.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioHmmerIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioHmmerIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_hmmer_index.get({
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

export function getRepositorySearchTypeBioOmeTiffQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ome_tiff.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ome_tiff', keyArgs] as const
}

export function getRepositorySearchTypeBioOmeTiffQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_ome_tiff.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioOmeTiffQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_ome_tiff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ome_tiff.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioOmeTiffQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioOmeTiffQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_ome_tiff.get({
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

export function getRepositorySearchTypeBioOntologyAssayQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_assay.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ontology_assay', keyArgs] as const
}

export function getRepositorySearchTypeBioOntologyAssayQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_assay.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioOntologyAssayQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_ontology_assay.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_assay.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioOntologyAssayQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioOntologyAssayQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_ontology_assay.get({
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

export function getRepositorySearchTypeBioOntologyCohortQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_cohort.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ontology_cohort', keyArgs] as const
}

export function getRepositorySearchTypeBioOntologyCohortQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_cohort.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioOntologyCohortQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_ontology_cohort.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_cohort.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioOntologyCohortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioOntologyCohortQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_ontology_cohort.get({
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

export function getRepositorySearchTypeBioOntologyPersonQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_person.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ontology_person', keyArgs] as const
}

export function getRepositorySearchTypeBioOntologyPersonQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_person.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioOntologyPersonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_ontology_person.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_person.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioOntologyPersonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioOntologyPersonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_ontology_person.get({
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

export function getRepositorySearchTypeBioOntologySampleQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_sample.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ontology_sample', keyArgs] as const
}

export function getRepositorySearchTypeBioOntologySampleQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_sample.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioOntologySampleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_ontology_sample.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_sample.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioOntologySampleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioOntologySampleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_ontology_sample.get({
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

export function getRepositorySearchTypeBioOntologySeriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ontology_series', keyArgs] as const
}

export function getRepositorySearchTypeBioOntologySeriesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_series.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioOntologySeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_ontology_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioOntologySeriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioOntologySeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_ontology_series.get({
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

export function getRepositorySearchTypeBioOntologyStudyQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_study.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_ontology_study', keyArgs] as const
}

export function getRepositorySearchTypeBioOntologyStudyQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_ontology_study.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioOntologyStudyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_ontology_study.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_ontology_study.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioOntologyStudyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioOntologyStudyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_ontology_study.get({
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

export function getRepositorySearchTypeBioSamQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_sam.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_sam', keyArgs] as const
}

export function getRepositorySearchTypeBioSamQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_sam.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioSamQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_sam.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_sam.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioSamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_sam.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioSamQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_sam.get({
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

export function getRepositorySearchTypeBioSfPdbQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_sf_pdb.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_sf_pdb', keyArgs] as const
}

export function getRepositorySearchTypeBioSfPdbQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_sf_pdb.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioSfPdbQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_sf_pdb.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_sf_pdb.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioSfPdbQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioSfPdbQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_sf_pdb.get({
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

export function getRepositorySearchTypeBioSraQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_sra.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_sra', keyArgs] as const
}

export function getRepositorySearchTypeBioSraQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_sra.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioSraQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_sra.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_sra.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioSraQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.bio_sra.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioSraQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_sra.get({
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

export function getRepositorySearchTypeBioStockholmQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_stockholm.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_stockholm', keyArgs] as const
}

export function getRepositorySearchTypeBioStockholmQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_stockholm.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioStockholmQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_stockholm.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_stockholm.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioStockholmQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioStockholmQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_stockholm.get({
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

export function getRepositorySearchTypeBioTaxonomyQueryKey(
  options?: Parameters<typeof client.repository.search.type.bio_taxonomy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bio_taxonomy', keyArgs] as const
}

export function getRepositorySearchTypeBioTaxonomyQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bio_taxonomy.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBioTaxonomyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bio_taxonomy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bio_taxonomy.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBioTaxonomyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBioTaxonomyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bio_taxonomy.get({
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

export function getRepositorySearchTypeBlogentryQueryKey(
  options?: Parameters<typeof client.repository.search.type.blogentry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/blogentry', keyArgs] as const
}

export function getRepositorySearchTypeBlogentryQueryOptions(
  options?: Parameters<typeof client.repository.search.type.blogentry.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBlogentryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.blogentry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.blogentry.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBlogentryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBlogentryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.blogentry.get({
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

export function getRepositorySearchTypeBolderRentalHousingQueryKey(
  options?: Parameters<typeof client.repository.search.type.bolder_rental_housing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bolder_rental_housing', keyArgs] as const
}

export function getRepositorySearchTypeBolderRentalHousingQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bolder_rental_housing.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBolderRentalHousingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bolder_rental_housing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bolder_rental_housing.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBolderRentalHousingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBolderRentalHousingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bolder_rental_housing.get({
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

export function getRepositorySearchTypeBookmarksQueryKey(
  options?: Parameters<typeof client.repository.search.type.bookmarks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/bookmarks', keyArgs] as const
}

export function getRepositorySearchTypeBookmarksQueryOptions(
  options?: Parameters<typeof client.repository.search.type.bookmarks.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBookmarksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.bookmarks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.bookmarks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBookmarksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBookmarksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.bookmarks.get({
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

export function getRepositorySearchTypeBostonCrimeQueryKey(
  options?: Parameters<typeof client.repository.search.type.boston_crime.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/boston_crime', keyArgs] as const
}

export function getRepositorySearchTypeBostonCrimeQueryOptions(
  options?: Parameters<typeof client.repository.search.type.boston_crime.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBostonCrimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.boston_crime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.boston_crime.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBostonCrimeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBostonCrimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.boston_crime.get({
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

export function getRepositorySearchTypeBoulder2017ElectionContributionsQueryOptions(
  options?: Parameters<
    typeof client.repository.search.type.boulder_2017_election_contributions.get
  >[0],
) {
  return {
    queryKey: getRepositorySearchTypeBoulder2017ElectionContributionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.repository.search.type.boulder_2017_election_contributions.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                typeof client.repository.search.type.boulder_2017_election_contributions.get
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBoulder2017ElectionContributionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBoulder2017ElectionContributionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.boulder_2017_election_contributions.get({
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

export function getRepositorySearchTypeBoulderCampaignContributionsQueryKey(
  options?: Parameters<typeof client.repository.search.type.boulder_campaign_contributions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/boulder_campaign_contributions', keyArgs] as const
}

export function getRepositorySearchTypeBoulderCampaignContributionsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.boulder_campaign_contributions.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBoulderCampaignContributionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.repository.search.type.boulder_campaign_contributions.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.boulder_campaign_contributions.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.boulder_campaign_contributions.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBoulderCampaignContributionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBoulderCampaignContributionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.boulder_campaign_contributions.get({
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

export function getRepositorySearchTypeBoulderConsultingServicesQueryKey(
  options?: Parameters<typeof client.repository.search.type.boulder_consulting_services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/boulder_consulting_services', keyArgs] as const
}

export function getRepositorySearchTypeBoulderConsultingServicesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.boulder_consulting_services.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBoulderConsultingServicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.boulder_consulting_services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.boulder_consulting_services.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.boulder_consulting_services.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBoulderConsultingServicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBoulderConsultingServicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.boulder_consulting_services.get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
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

export function getRepositorySearchTypeBoulderCountyVoterDetailsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.boulder_county_voter_details.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBoulderCountyVoterDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.boulder_county_voter_details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.boulder_county_voter_details.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.boulder_county_voter_details.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBoulderCountyVoterDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBoulderCountyVoterDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.boulder_county_voter_details.get({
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

export function getRepositorySearchTypeBoulderCrimesQueryKey(
  options?: Parameters<typeof client.repository.search.type.boulder_crimes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/boulder_crimes', keyArgs] as const
}

export function getRepositorySearchTypeBoulderCrimesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.boulder_crimes.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBoulderCrimesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.boulder_crimes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.boulder_crimes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBoulderCrimesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBoulderCrimesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.boulder_crimes.get({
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

export function getRepositorySearchTypeBoulderEmailsQueryKey(
  options?: Parameters<typeof client.repository.search.type.boulder_emails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/boulder_emails', keyArgs] as const
}

export function getRepositorySearchTypeBoulderEmailsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.boulder_emails.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBoulderEmailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.boulder_emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.boulder_emails.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBoulderEmailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBoulderEmailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.boulder_emails.get({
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

export function getRepositorySearchTypeBoulderEmployeeSalariesQueryKey(
  options?: Parameters<typeof client.repository.search.type.boulder_employee_salaries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/boulder_employee_salaries', keyArgs] as const
}

export function getRepositorySearchTypeBoulderEmployeeSalariesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.boulder_employee_salaries.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeBoulderEmployeeSalariesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.boulder_employee_salaries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.boulder_employee_salaries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.boulder_employee_salaries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeBoulderEmployeeSalariesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeBoulderEmployeeSalariesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.boulder_employee_salaries.get({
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

export function getRepositorySearchTypeCalendarQueryKey(
  options?: Parameters<typeof client.repository.search.type.calendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/calendar', keyArgs] as const
}

export function getRepositorySearchTypeCalendarQueryOptions(
  options?: Parameters<typeof client.repository.search.type.calendar.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeCalendarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.calendar.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeCalendarQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeCalendarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.calendar.get({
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

export function getRepositorySearchTypeCampaignDonorsQueryKey(
  options?: Parameters<typeof client.repository.search.type.campaign_donors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/campaign_donors', keyArgs] as const
}

export function getRepositorySearchTypeCampaignDonorsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.campaign_donors.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeCampaignDonorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.campaign_donors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.campaign_donors.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeCampaignDonorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeCampaignDonorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.campaign_donors.get({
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

export function getRepositorySearchTypeCampaignExpendituresQueryKey(
  options?: Parameters<typeof client.repository.search.type.campaign_expenditures.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/campaign_expenditures', keyArgs] as const
}

export function getRepositorySearchTypeCampaignExpendituresQueryOptions(
  options?: Parameters<typeof client.repository.search.type.campaign_expenditures.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeCampaignExpendituresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.campaign_expenditures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.campaign_expenditures.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeCampaignExpendituresQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeCampaignExpendituresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.campaign_expenditures.get({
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

export function getRepositorySearchTypeCataloglinkQueryKey(
  options?: Parameters<typeof client.repository.search.type.cataloglink.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/cataloglink', keyArgs] as const
}

export function getRepositorySearchTypeCataloglinkQueryOptions(
  options?: Parameters<typeof client.repository.search.type.cataloglink.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeCataloglinkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.cataloglink.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.cataloglink.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeCataloglinkQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeCataloglinkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.cataloglink.get({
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

export function getRepositorySearchTypeCdmGridQueryKey(
  options?: Parameters<typeof client.repository.search.type.cdm_grid.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/cdm_grid', keyArgs] as const
}

export function getRepositorySearchTypeCdmGridQueryOptions(
  options?: Parameters<typeof client.repository.search.type.cdm_grid.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeCdmGridQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.cdm_grid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.cdm_grid.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeCdmGridQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeCdmGridQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.cdm_grid.get({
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

export function getRepositorySearchTypeChatroomQueryKey(
  options?: Parameters<typeof client.repository.search.type.chatroom.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/chatroom', keyArgs] as const
}

export function getRepositorySearchTypeChatroomQueryOptions(
  options?: Parameters<typeof client.repository.search.type.chatroom.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeChatroomQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.chatroom.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.chatroom.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeChatroomQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeChatroomQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.chatroom.get({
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

export function getRepositorySearchTypeColoradoWaterRightsQueryKey(
  options?: Parameters<typeof client.repository.search.type.colorado_water_rights.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/colorado_water_rights', keyArgs] as const
}

export function getRepositorySearchTypeColoradoWaterRightsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.colorado_water_rights.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeColoradoWaterRightsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.colorado_water_rights.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.colorado_water_rights.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeColoradoWaterRightsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeColoradoWaterRightsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.colorado_water_rights.get({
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

export function getRepositorySearchTypeCommitteeDonationsQueryKey(
  options?: Parameters<typeof client.repository.search.type.committee_donations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/committee_donations', keyArgs] as const
}

export function getRepositorySearchTypeCommitteeDonationsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.committee_donations.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeCommitteeDonationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.committee_donations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.committee_donations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeCommitteeDonationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeCommitteeDonationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.committee_donations.get({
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

export function getRepositorySearchTypeCommunityDatahubQueryKey(
  options?: Parameters<typeof client.repository.search.type.community_datahub.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/community_datahub', keyArgs] as const
}

export function getRepositorySearchTypeCommunityDatahubQueryOptions(
  options?: Parameters<typeof client.repository.search.type.community_datahub.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeCommunityDatahubQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.community_datahub.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.community_datahub.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeCommunityDatahubQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeCommunityDatahubQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.community_datahub.get({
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

export function getRepositorySearchTypeCommunityResourceQueryKey(
  options?: Parameters<typeof client.repository.search.type.community_resource.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/community_resource', keyArgs] as const
}

export function getRepositorySearchTypeCommunityResourceQueryOptions(
  options?: Parameters<typeof client.repository.search.type.community_resource.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeCommunityResourceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.community_resource.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.community_resource.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeCommunityResourceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeCommunityResourceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.community_resource.get({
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

export function getRepositorySearchTypeConstructionPermitsQueryKey(
  options?: Parameters<typeof client.repository.search.type.construction_permits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/construction_permits', keyArgs] as const
}

export function getRepositorySearchTypeConstructionPermitsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.construction_permits.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeConstructionPermitsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.construction_permits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.construction_permits.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeConstructionPermitsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeConstructionPermitsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.construction_permits.get({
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

export function getRepositorySearchTypeContactQueryKey(
  options?: Parameters<typeof client.repository.search.type.contact.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/contact', keyArgs] as const
}

export function getRepositorySearchTypeContactQueryOptions(
  options?: Parameters<typeof client.repository.search.type.contact.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeContactQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.contact.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.contact.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.contact.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeContactQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeContactQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.contact.get({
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

export function getRepositorySearchTypeDbCoIndicatorsQueryKey(
  options?: Parameters<typeof client.repository.search.type.db_co_indicators.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/db_co_indicators', keyArgs] as const
}

export function getRepositorySearchTypeDbCoIndicatorsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.db_co_indicators.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeDbCoIndicatorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.db_co_indicators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.db_co_indicators.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeDbCoIndicatorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeDbCoIndicatorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.db_co_indicators.get({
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

export function getRepositorySearchTypeEarthSatelliteLandsatQueryKey(
  options?: Parameters<typeof client.repository.search.type.earth_satellite_landsat.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/earth_satellite_landsat', keyArgs] as const
}

export function getRepositorySearchTypeEarthSatelliteLandsatQueryOptions(
  options?: Parameters<typeof client.repository.search.type.earth_satellite_landsat.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeEarthSatelliteLandsatQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.earth_satellite_landsat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.earth_satellite_landsat.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeEarthSatelliteLandsatQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeEarthSatelliteLandsatQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.earth_satellite_landsat.get({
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

export function getRepositorySearchTypeFaqQueryKey(
  options?: Parameters<typeof client.repository.search.type.faq.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/faq', keyArgs] as const
}

export function getRepositorySearchTypeFaqQueryOptions(
  options?: Parameters<typeof client.repository.search.type.faq.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeFaqQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.faq.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.faq.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.faq.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeFaqQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.faq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeFaqQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.faq.get({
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

export function getRepositorySearchTypeFecPacsQueryKey(
  options?: Parameters<typeof client.repository.search.type.fec_pacs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/fec_pacs', keyArgs] as const
}

export function getRepositorySearchTypeFecPacsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.fec_pacs.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeFecPacsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.fec_pacs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.fec_pacs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeFecPacsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeFecPacsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.fec_pacs.get({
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

export function getRepositorySearchTypeFeccandidatesQueryKey(
  options?: Parameters<typeof client.repository.search.type.feccandidates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/feccandidates', keyArgs] as const
}

export function getRepositorySearchTypeFeccandidatesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.feccandidates.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeFeccandidatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.feccandidates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.feccandidates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeFeccandidatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeFeccandidatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.feccandidates.get({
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

export function getRepositorySearchTypeFeedQueryKey(
  options?: Parameters<typeof client.repository.search.type.feed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/feed', keyArgs] as const
}

export function getRepositorySearchTypeFeedQueryOptions(
  options?: Parameters<typeof client.repository.search.type.feed.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeFeedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.feed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.feed.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.feed.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeFeedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.feed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeFeedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.feed.get({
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

export function getRepositorySearchTypeFileQueryKey(
  options?: Parameters<typeof client.repository.search.type.file.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/file', keyArgs] as const
}

export function getRepositorySearchTypeFileQueryOptions(
  options?: Parameters<typeof client.repository.search.type.file.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeFileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.file.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.file.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.file.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.file.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeFileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.file.get({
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

export function getRepositorySearchTypeFitsDataQueryKey(
  options?: Parameters<typeof client.repository.search.type.fits_data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/fits_data', keyArgs] as const
}

export function getRepositorySearchTypeFitsDataQueryOptions(
  options?: Parameters<typeof client.repository.search.type.fits_data.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeFitsDataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.fits_data.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.fits_data.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeFitsDataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeFitsDataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.fits_data.get({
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

export function getRepositorySearchTypeFtpQueryKey(
  options?: Parameters<typeof client.repository.search.type.ftp.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/ftp', keyArgs] as const
}

export function getRepositorySearchTypeFtpQueryOptions(
  options?: Parameters<typeof client.repository.search.type.ftp.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeFtpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.ftp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.ftp.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeFtpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.ftp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeFtpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.ftp.get({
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

export function getRepositorySearchTypeGadgetsCountdownQueryKey(
  options?: Parameters<typeof client.repository.search.type.gadgets_countdown.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/gadgets_countdown', keyArgs] as const
}

export function getRepositorySearchTypeGadgetsCountdownQueryOptions(
  options?: Parameters<typeof client.repository.search.type.gadgets_countdown.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGadgetsCountdownQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.gadgets_countdown.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gadgets_countdown.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGadgetsCountdownQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeGadgetsCountdownQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.gadgets_countdown.get({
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

export function getRepositorySearchTypeGadgetsStockQueryKey(
  options?: Parameters<typeof client.repository.search.type.gadgets_stock.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/gadgets_stock', keyArgs] as const
}

export function getRepositorySearchTypeGadgetsStockQueryOptions(
  options?: Parameters<typeof client.repository.search.type.gadgets_stock.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGadgetsStockQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.gadgets_stock.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gadgets_stock.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGadgetsStockQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeGadgetsStockQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.gadgets_stock.get({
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

export function getRepositorySearchTypeGadgetsWeatherQueryKey(
  options?: Parameters<typeof client.repository.search.type.gadgets_weather.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/gadgets_weather', keyArgs] as const
}

export function getRepositorySearchTypeGadgetsWeatherQueryOptions(
  options?: Parameters<typeof client.repository.search.type.gadgets_weather.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGadgetsWeatherQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.gadgets_weather.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gadgets_weather.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGadgetsWeatherQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeGadgetsWeatherQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.gadgets_weather.get({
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

export function getRepositorySearchTypeGazeteerCensusTractsQueryKey(
  options?: Parameters<typeof client.repository.search.type.gazeteer_census_tracts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/gazeteer_census_tracts', keyArgs] as const
}

export function getRepositorySearchTypeGazeteerCensusTractsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.gazeteer_census_tracts.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGazeteerCensusTractsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.gazeteer_census_tracts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gazeteer_census_tracts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGazeteerCensusTractsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeGazeteerCensusTractsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.gazeteer_census_tracts.get({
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

export function getRepositorySearchTypeGazeteerCountiesQueryKey(
  options?: Parameters<typeof client.repository.search.type.gazeteer_counties.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/gazeteer_counties', keyArgs] as const
}

export function getRepositorySearchTypeGazeteerCountiesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.gazeteer_counties.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGazeteerCountiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.gazeteer_counties.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gazeteer_counties.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGazeteerCountiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeGazeteerCountiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.gazeteer_counties.get({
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

export function getRepositorySearchTypeGeoGeojsonQueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_geojson.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_geojson', keyArgs] as const
}

export function getRepositorySearchTypeGeoGeojsonQueryOptions(
  options?: Parameters<typeof client.repository.search.type.geo_geojson.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGeoGeojsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.geo_geojson.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_geojson.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGeoGeojsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeGeoGeojsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.geo_geojson.get({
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

export function getRepositorySearchTypeGeoGeotiffQueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_geotiff.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_geotiff', keyArgs] as const
}

export function getRepositorySearchTypeGeoGeotiffQueryOptions(
  options?: Parameters<typeof client.repository.search.type.geo_geotiff.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGeoGeotiffQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.geo_geotiff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_geotiff.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGeoGeotiffQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeGeoGeotiffQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.geo_geotiff.get({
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

export function getRepositorySearchTypeGeoGpxQueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_gpx.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_gpx', keyArgs] as const
}

export function getRepositorySearchTypeGeoGpxQueryOptions(
  options?: Parameters<typeof client.repository.search.type.geo_gpx.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGeoGpxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.geo_gpx.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_gpx.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGeoGpxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_gpx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeGeoGpxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.geo_gpx.get({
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

export function getRepositorySearchTypeGeoHdf5QueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_hdf5.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_hdf5', keyArgs] as const
}

export function getRepositorySearchTypeGeoHdf5QueryOptions(
  options?: Parameters<typeof client.repository.search.type.geo_hdf5.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGeoHdf5QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.geo_hdf5.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_hdf5.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGeoHdf5QueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeGeoHdf5QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.geo_hdf5.get({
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

export function getRepositorySearchTypeGeoKmlQueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_kml.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_kml', keyArgs] as const
}

export function getRepositorySearchTypeGeoKmlQueryOptions(
  options?: Parameters<typeof client.repository.search.type.geo_kml.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGeoKmlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.geo_kml.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_kml.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGeoKmlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.geo_kml.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeGeoKmlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.geo_kml.get({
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

export function getRepositorySearchTypeGeoShapefileQueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_shapefile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_shapefile', keyArgs] as const
}

export function getRepositorySearchTypeGeoShapefileQueryOptions(
  options?: Parameters<typeof client.repository.search.type.geo_shapefile.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGeoShapefileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.geo_shapefile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGeoShapefileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeGeoShapefileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.geo_shapefile.get({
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

export function getRepositorySearchTypeGeoShapefileFipsQueryKey(
  options?: Parameters<typeof client.repository.search.type.geo_shapefile_fips.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/geo_shapefile_fips', keyArgs] as const
}

export function getRepositorySearchTypeGeoShapefileFipsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.geo_shapefile_fips.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGeoShapefileFipsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.geo_shapefile_fips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.geo_shapefile_fips.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGeoShapefileFipsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeGeoShapefileFipsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.geo_shapefile_fips.get({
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

export function getRepositorySearchTypeGlossaryQueryKey(
  options?: Parameters<typeof client.repository.search.type.glossary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/glossary', keyArgs] as const
}

export function getRepositorySearchTypeGlossaryQueryOptions(
  options?: Parameters<typeof client.repository.search.type.glossary.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGlossaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.glossary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.glossary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGlossaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeGlossaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.glossary.get({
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

export function getRepositorySearchTypeGridaggregationQueryKey(
  options?: Parameters<typeof client.repository.search.type.gridaggregation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/gridaggregation', keyArgs] as const
}

export function getRepositorySearchTypeGridaggregationQueryOptions(
  options?: Parameters<typeof client.repository.search.type.gridaggregation.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGridaggregationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.gridaggregation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.gridaggregation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGridaggregationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeGridaggregationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.gridaggregation.get({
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

export function getRepositorySearchTypeGroupQueryKey(
  options?: Parameters<typeof client.repository.search.type.group.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/group', keyArgs] as const
}

export function getRepositorySearchTypeGroupQueryOptions(
  options?: Parameters<typeof client.repository.search.type.group.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.group.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.group.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.group.get({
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

export function getRepositorySearchTypeHipchatGroupQueryKey(
  options?: Parameters<typeof client.repository.search.type.hipchat_group.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/hipchat_group', keyArgs] as const
}

export function getRepositorySearchTypeHipchatGroupQueryOptions(
  options?: Parameters<typeof client.repository.search.type.hipchat_group.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeHipchatGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.hipchat_group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.hipchat_group.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeHipchatGroupQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeHipchatGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.hipchat_group.get({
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

export function getRepositorySearchTypeHomepageQueryKey(
  options?: Parameters<typeof client.repository.search.type.homepage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/homepage', keyArgs] as const
}

export function getRepositorySearchTypeHomepageQueryOptions(
  options?: Parameters<typeof client.repository.search.type.homepage.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeHomepageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.homepage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.homepage.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeHomepageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeHomepageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.homepage.get({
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

export function getRepositorySearchTypeIncidentQueryKey(
  options?: Parameters<typeof client.repository.search.type.incident.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/incident', keyArgs] as const
}

export function getRepositorySearchTypeIncidentQueryOptions(
  options?: Parameters<typeof client.repository.search.type.incident.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeIncidentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.incident.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.incident.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.incident.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeIncidentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeIncidentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.incident.get({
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

export function getRepositorySearchTypeJeopardyQueryKey(
  options?: Parameters<typeof client.repository.search.type.jeopardy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/jeopardy', keyArgs] as const
}

export function getRepositorySearchTypeJeopardyQueryOptions(
  options?: Parameters<typeof client.repository.search.type.jeopardy.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeJeopardyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.jeopardy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.jeopardy.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeJeopardyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeJeopardyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.jeopardy.get({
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

export function getRepositorySearchTypeLatlonimageQueryKey(
  options?: Parameters<typeof client.repository.search.type.latlonimage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/latlonimage', keyArgs] as const
}

export function getRepositorySearchTypeLatlonimageQueryOptions(
  options?: Parameters<typeof client.repository.search.type.latlonimage.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeLatlonimageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.latlonimage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.latlonimage.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeLatlonimageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeLatlonimageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.latlonimage.get({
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

export function getRepositorySearchTypeLidarCollectionQueryKey(
  options?: Parameters<typeof client.repository.search.type.lidar_collection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/lidar_collection', keyArgs] as const
}

export function getRepositorySearchTypeLidarCollectionQueryOptions(
  options?: Parameters<typeof client.repository.search.type.lidar_collection.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeLidarCollectionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.lidar_collection.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.lidar_collection.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeLidarCollectionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeLidarCollectionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.lidar_collection.get({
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

export function getRepositorySearchTypeLidarLasQueryKey(
  options?: Parameters<typeof client.repository.search.type.lidar_las.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/lidar_las', keyArgs] as const
}

export function getRepositorySearchTypeLidarLasQueryOptions(
  options?: Parameters<typeof client.repository.search.type.lidar_las.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeLidarLasQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.lidar_las.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.lidar_las.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeLidarLasQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeLidarLasQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.lidar_las.get({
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

export function getRepositorySearchTypeLidarLvisQueryKey(
  options?: Parameters<typeof client.repository.search.type.lidar_lvis.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/lidar_lvis', keyArgs] as const
}

export function getRepositorySearchTypeLidarLvisQueryOptions(
  options?: Parameters<typeof client.repository.search.type.lidar_lvis.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeLidarLvisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.lidar_lvis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.lidar_lvis.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeLidarLvisQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeLidarLvisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.lidar_lvis.get({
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

export function getRepositorySearchTypeLinkQueryKey(
  options?: Parameters<typeof client.repository.search.type.link.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/link', keyArgs] as const
}

export function getRepositorySearchTypeLinkQueryOptions(
  options?: Parameters<typeof client.repository.search.type.link.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeLinkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.link.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.link.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.link.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeLinkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.link.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeLinkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.link.get({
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

export function getRepositorySearchTypeLocalfilesQueryKey(
  options?: Parameters<typeof client.repository.search.type.localfiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/localfiles', keyArgs] as const
}

export function getRepositorySearchTypeLocalfilesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.localfiles.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeLocalfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.localfiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.localfiles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeLocalfilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeLocalfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.localfiles.get({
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

export function getRepositorySearchTypeLocationsQueryKey(
  options?: Parameters<typeof client.repository.search.type.locations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/locations', keyArgs] as const
}

export function getRepositorySearchTypeLocationsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.locations.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeLocationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.locations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.locations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeLocationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeLocationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.locations.get({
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

export function getRepositorySearchTypeMapGooglemapQueryKey(
  options?: Parameters<typeof client.repository.search.type.map_googlemap.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/map_googlemap', keyArgs] as const
}

export function getRepositorySearchTypeMapGooglemapQueryOptions(
  options?: Parameters<typeof client.repository.search.type.map_googlemap.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeMapGooglemapQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.map_googlemap.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.map_googlemap.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeMapGooglemapQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeMapGooglemapQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.map_googlemap.get({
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

export function getRepositorySearchTypeMediaAudiofileQueryKey(
  options?: Parameters<typeof client.repository.search.type.media_audiofile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/media_audiofile', keyArgs] as const
}

export function getRepositorySearchTypeMediaAudiofileQueryOptions(
  options?: Parameters<typeof client.repository.search.type.media_audiofile.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeMediaAudiofileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.media_audiofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_audiofile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeMediaAudiofileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeMediaAudiofileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.media_audiofile.get({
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

export function getRepositorySearchTypeMediaImageloopQueryKey(
  options?: Parameters<typeof client.repository.search.type.media_imageloop.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/media_imageloop', keyArgs] as const
}

export function getRepositorySearchTypeMediaImageloopQueryOptions(
  options?: Parameters<typeof client.repository.search.type.media_imageloop.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeMediaImageloopQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.media_imageloop.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_imageloop.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeMediaImageloopQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeMediaImageloopQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.media_imageloop.get({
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

export function getRepositorySearchTypeMediaPhotoalbumQueryKey(
  options?: Parameters<typeof client.repository.search.type.media_photoalbum.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/media_photoalbum', keyArgs] as const
}

export function getRepositorySearchTypeMediaPhotoalbumQueryOptions(
  options?: Parameters<typeof client.repository.search.type.media_photoalbum.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeMediaPhotoalbumQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.media_photoalbum.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_photoalbum.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeMediaPhotoalbumQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeMediaPhotoalbumQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.media_photoalbum.get({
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

export function getRepositorySearchTypeMediaVideoChannelQueryKey(
  options?: Parameters<typeof client.repository.search.type.media_video_channel.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/media_video_channel', keyArgs] as const
}

export function getRepositorySearchTypeMediaVideoChannelQueryOptions(
  options?: Parameters<typeof client.repository.search.type.media_video_channel.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeMediaVideoChannelQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.media_video_channel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_video_channel.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeMediaVideoChannelQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeMediaVideoChannelQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.media_video_channel.get({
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

export function getRepositorySearchTypeMediaVideoQuicktimeQueryKey(
  options?: Parameters<typeof client.repository.search.type.media_video_quicktime.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/media_video_quicktime', keyArgs] as const
}

export function getRepositorySearchTypeMediaVideoQuicktimeQueryOptions(
  options?: Parameters<typeof client.repository.search.type.media_video_quicktime.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeMediaVideoQuicktimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.media_video_quicktime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_video_quicktime.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeMediaVideoQuicktimeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeMediaVideoQuicktimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.media_video_quicktime.get({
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

export function getRepositorySearchTypeMediaYoutubevideoQueryKey(
  options?: Parameters<typeof client.repository.search.type.media_youtubevideo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/media_youtubevideo', keyArgs] as const
}

export function getRepositorySearchTypeMediaYoutubevideoQueryOptions(
  options?: Parameters<typeof client.repository.search.type.media_youtubevideo.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeMediaYoutubevideoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.media_youtubevideo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.media_youtubevideo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeMediaYoutubevideoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeMediaYoutubevideoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.media_youtubevideo.get({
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

export function getRepositorySearchTypeNotesQueryKey(
  options?: Parameters<typeof client.repository.search.type.notes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/notes', keyArgs] as const
}

export function getRepositorySearchTypeNotesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.notes.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeNotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.notes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.notes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeNotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.notes.get({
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

export function getRepositorySearchTypeNotesJsonfileQueryKey(
  options?: Parameters<typeof client.repository.search.type.notes_jsonfile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/notes_jsonfile', keyArgs] as const
}

export function getRepositorySearchTypeNotesJsonfileQueryOptions(
  options?: Parameters<typeof client.repository.search.type.notes_jsonfile.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeNotesJsonfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.notes_jsonfile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.notes_jsonfile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeNotesJsonfileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeNotesJsonfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.notes_jsonfile.get({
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

export function getRepositorySearchTypeNotesNoteQueryKey(
  options?: Parameters<typeof client.repository.search.type.notes_note.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/notes_note', keyArgs] as const
}

export function getRepositorySearchTypeNotesNoteQueryOptions(
  options?: Parameters<typeof client.repository.search.type.notes_note.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeNotesNoteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.notes_note.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.notes_note.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeNotesNoteQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeNotesNoteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.notes_note.get({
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

export function getRepositorySearchTypeNotesNotebookQueryKey(
  options?: Parameters<typeof client.repository.search.type.notes_notebook.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/notes_notebook', keyArgs] as const
}

export function getRepositorySearchTypeNotesNotebookQueryOptions(
  options?: Parameters<typeof client.repository.search.type.notes_notebook.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeNotesNotebookQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.notes_notebook.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.notes_notebook.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeNotesNotebookQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeNotesNotebookQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.notes_notebook.get({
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

export function getRepositorySearchTypeNwsfeedQueryKey(
  options?: Parameters<typeof client.repository.search.type.nwsfeed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/nwsfeed', keyArgs] as const
}

export function getRepositorySearchTypeNwsfeedQueryOptions(
  options?: Parameters<typeof client.repository.search.type.nwsfeed.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeNwsfeedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.nwsfeed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.nwsfeed.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeNwsfeedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeNwsfeedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.nwsfeed.get({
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

export function getRepositorySearchTypeOpendaplinkQueryKey(
  options?: Parameters<typeof client.repository.search.type.opendaplink.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/opendaplink', keyArgs] as const
}

export function getRepositorySearchTypeOpendaplinkQueryOptions(
  options?: Parameters<typeof client.repository.search.type.opendaplink.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeOpendaplinkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.opendaplink.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.opendaplink.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeOpendaplinkQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeOpendaplinkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.opendaplink.get({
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

export function getRepositorySearchTypeOwlClassQueryKey(
  options?: Parameters<(typeof client.repository.search.type)['owl.class']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/owl.class', keyArgs] as const
}

export function getRepositorySearchTypeOwlClassQueryOptions(
  options?: Parameters<(typeof client.repository.search.type)['owl.class']['get']>[0],
) {
  return {
    queryKey: getRepositorySearchTypeOwlClassQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type['owl.class'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.repository.search.type)['owl.class']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeOwlClassQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeOwlClassQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type['owl.class'].get({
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

export function getRepositorySearchTypeOwlOntologyQueryKey(
  options?: Parameters<(typeof client.repository.search.type)['owl.ontology']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/owl.ontology', keyArgs] as const
}

export function getRepositorySearchTypeOwlOntologyQueryOptions(
  options?: Parameters<(typeof client.repository.search.type)['owl.ontology']['get']>[0],
) {
  return {
    queryKey: getRepositorySearchTypeOwlOntologyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type['owl.ontology'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.repository.search.type)['owl.ontology']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeOwlOntologyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeOwlOntologyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type['owl.ontology'].get({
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

export function getRepositorySearchTypePasteitentryQueryKey(
  options?: Parameters<typeof client.repository.search.type.pasteitentry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/pasteitentry', keyArgs] as const
}

export function getRepositorySearchTypePasteitentryQueryOptions(
  options?: Parameters<typeof client.repository.search.type.pasteitentry.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypePasteitentryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.pasteitentry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.pasteitentry.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypePasteitentryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypePasteitentryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.pasteitentry.get({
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

export function getRepositorySearchTypePointTextQueryKey(
  options?: Parameters<typeof client.repository.search.type.point_text.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/point_text', keyArgs] as const
}

export function getRepositorySearchTypePointTextQueryOptions(
  options?: Parameters<typeof client.repository.search.type.point_text.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypePointTextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.point_text.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.point_text.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypePointTextQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypePointTextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.point_text.get({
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

export function getRepositorySearchTypePoliceStopDataQueryKey(
  options?: Parameters<typeof client.repository.search.type.police_stop_data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/police_stop_data', keyArgs] as const
}

export function getRepositorySearchTypePoliceStopDataQueryOptions(
  options?: Parameters<typeof client.repository.search.type.police_stop_data.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypePoliceStopDataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.police_stop_data.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.police_stop_data.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypePoliceStopDataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypePoliceStopDataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.police_stop_data.get({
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

export function getRepositorySearchTypePollQueryKey(
  options?: Parameters<typeof client.repository.search.type.poll.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/poll', keyArgs] as const
}

export function getRepositorySearchTypePollQueryOptions(
  options?: Parameters<typeof client.repository.search.type.poll.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypePollQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.poll.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.poll.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.poll.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypePollQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.poll.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypePollQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.poll.get({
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

export function getRepositorySearchTypeProjectCampaignQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_campaign.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_campaign', keyArgs] as const
}

export function getRepositorySearchTypeProjectCampaignQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_campaign.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectCampaignQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_campaign.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_campaign.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectCampaignQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectCampaignQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_campaign.get({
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

export function getRepositorySearchTypeProjectCasestudyQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_casestudy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_casestudy', keyArgs] as const
}

export function getRepositorySearchTypeProjectCasestudyQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_casestudy.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectCasestudyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_casestudy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_casestudy.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectCasestudyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectCasestudyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_casestudy.get({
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

export function getRepositorySearchTypeProjectContributionQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_contribution.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_contribution', keyArgs] as const
}

export function getRepositorySearchTypeProjectContributionQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_contribution.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectContributionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_contribution.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_contribution.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectContributionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectContributionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_contribution.get({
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

export function getRepositorySearchTypeProjectDataformatQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_dataformat.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_dataformat', keyArgs] as const
}

export function getRepositorySearchTypeProjectDataformatQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_dataformat.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectDataformatQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_dataformat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_dataformat.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectDataformatQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectDataformatQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_dataformat.get({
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

export function getRepositorySearchTypeProjectDatasetQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_dataset.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_dataset', keyArgs] as const
}

export function getRepositorySearchTypeProjectDatasetQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_dataset.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectDatasetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_dataset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_dataset.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectDatasetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectDatasetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_dataset.get({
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

export function getRepositorySearchTypeProjectDeploymentQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_deployment.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_deployment', keyArgs] as const
}

export function getRepositorySearchTypeProjectDeploymentQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_deployment.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectDeploymentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_deployment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_deployment.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectDeploymentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectDeploymentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_deployment.get({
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

export function getRepositorySearchTypeProjectExperimentQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_experiment.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_experiment', keyArgs] as const
}

export function getRepositorySearchTypeProjectExperimentQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_experiment.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectExperimentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_experiment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_experiment.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectExperimentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectExperimentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_experiment.get({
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

export function getRepositorySearchTypeProjectFieldnoteQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_fieldnote.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_fieldnote', keyArgs] as const
}

export function getRepositorySearchTypeProjectFieldnoteQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_fieldnote.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectFieldnoteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_fieldnote.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_fieldnote.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectFieldnoteQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectFieldnoteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_fieldnote.get({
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

export function getRepositorySearchTypeProjectGpsControlpointsQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_gps_controlpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_gps_controlpoints', keyArgs] as const
}

export function getRepositorySearchTypeProjectGpsControlpointsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_gps_controlpoints.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectGpsControlpointsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_gps_controlpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_gps_controlpoints.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_gps_controlpoints.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectGpsControlpointsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectGpsControlpointsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_gps_controlpoints.get({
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

export function getRepositorySearchTypeProjectGpsRawQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_gps_raw.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_gps_raw', keyArgs] as const
}

export function getRepositorySearchTypeProjectGpsRawQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_gps_raw.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectGpsRawQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_gps_raw.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_gps_raw.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectGpsRawQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectGpsRawQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_gps_raw.get({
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

export function getRepositorySearchTypeProjectGpsRinexQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_gps_rinex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_gps_rinex', keyArgs] as const
}

export function getRepositorySearchTypeProjectGpsRinexQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_gps_rinex.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectGpsRinexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_gps_rinex.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_gps_rinex.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectGpsRinexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectGpsRinexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_gps_rinex.get({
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

export function getRepositorySearchTypeProjectInstrumentQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_instrument.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_instrument', keyArgs] as const
}

export function getRepositorySearchTypeProjectInstrumentQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_instrument.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectInstrumentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_instrument.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_instrument.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectInstrumentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectInstrumentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_instrument.get({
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

export function getRepositorySearchTypeProjectLearningResourceQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_learning_resource.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_learning_resource', keyArgs] as const
}

export function getRepositorySearchTypeProjectLearningResourceQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_learning_resource.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectLearningResourceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_learning_resource.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_learning_resource.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_learning_resource.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectLearningResourceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectLearningResourceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_learning_resource.get({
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

export function getRepositorySearchTypeProjectMeetingQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_meeting.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_meeting', keyArgs] as const
}

export function getRepositorySearchTypeProjectMeetingQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_meeting.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectMeetingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_meeting.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_meeting.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectMeetingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectMeetingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_meeting.get({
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

export function getRepositorySearchTypeProjectOrganizationQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_organization.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_organization', keyArgs] as const
}

export function getRepositorySearchTypeProjectOrganizationQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_organization.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectOrganizationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_organization.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_organization.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectOrganizationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectOrganizationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_organization.get({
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

export function getRepositorySearchTypeProjectProgramQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_program.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_program', keyArgs] as const
}

export function getRepositorySearchTypeProjectProgramQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_program.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectProgramQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_program.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_program.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectProgramQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectProgramQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_program.get({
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

export function getRepositorySearchTypeProjectProjectQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_project.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_project', keyArgs] as const
}

export function getRepositorySearchTypeProjectProjectQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_project.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectProjectQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_project.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_project.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectProjectQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectProjectQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_project.get({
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

export function getRepositorySearchTypeProjectServiceQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_service.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_service', keyArgs] as const
}

export function getRepositorySearchTypeProjectServiceQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_service.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectServiceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_service.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_service.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectServiceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectServiceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_service.get({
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

export function getRepositorySearchTypeProjectSiteQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_site.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_site', keyArgs] as const
}

export function getRepositorySearchTypeProjectSiteQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_site.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectSiteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_site.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_site.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectSiteQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectSiteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_site.get({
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

export function getRepositorySearchTypeProjectSoftwarepackageQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_softwarepackage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_softwarepackage', keyArgs] as const
}

export function getRepositorySearchTypeProjectSoftwarepackageQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_softwarepackage.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectSoftwarepackageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_softwarepackage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_softwarepackage.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectSoftwarepackageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectSoftwarepackageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_softwarepackage.get({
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

export function getRepositorySearchTypeProjectStandardNameQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_standard_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_standard_name', keyArgs] as const
}

export function getRepositorySearchTypeProjectStandardNameQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_standard_name.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectStandardNameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_standard_name.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_standard_name.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectStandardNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectStandardNameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_standard_name.get({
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

export function getRepositorySearchTypeProjectSurveylocationQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_surveylocation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_surveylocation', keyArgs] as const
}

export function getRepositorySearchTypeProjectSurveylocationQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_surveylocation.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectSurveylocationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_surveylocation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_surveylocation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectSurveylocationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectSurveylocationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_surveylocation.get({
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

export function getRepositorySearchTypeProjectTermQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_term.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_term', keyArgs] as const
}

export function getRepositorySearchTypeProjectTermQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_term.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectTermQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_term.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_term.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectTermQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectTermQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_term.get({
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

export function getRepositorySearchTypeProjectVisitQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_visit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_visit', keyArgs] as const
}

export function getRepositorySearchTypeProjectVisitQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_visit.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectVisitQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_visit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_visit.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectVisitQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectVisitQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_visit.get({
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

export function getRepositorySearchTypeProjectVocabularyQueryKey(
  options?: Parameters<typeof client.repository.search.type.project_vocabulary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/project_vocabulary', keyArgs] as const
}

export function getRepositorySearchTypeProjectVocabularyQueryOptions(
  options?: Parameters<typeof client.repository.search.type.project_vocabulary.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeProjectVocabularyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.project_vocabulary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.project_vocabulary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeProjectVocabularyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeProjectVocabularyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.project_vocabulary.get({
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

export function getRepositorySearchTypePropertySalesQueryKey(
  options?: Parameters<typeof client.repository.search.type.property_sales.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/property_sales', keyArgs] as const
}

export function getRepositorySearchTypePropertySalesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.property_sales.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypePropertySalesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.property_sales.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.property_sales.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypePropertySalesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypePropertySalesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.property_sales.get({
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

export function getRepositorySearchTypePropertydbQueryKey(
  options?: Parameters<typeof client.repository.search.type.propertydb.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/propertydb', keyArgs] as const
}

export function getRepositorySearchTypePropertydbQueryOptions(
  options?: Parameters<typeof client.repository.search.type.propertydb.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypePropertydbQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.propertydb.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.propertydb.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypePropertydbQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypePropertydbQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.propertydb.get({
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

export function getRepositorySearchTypePythonNotebookQueryKey(
  options?: Parameters<typeof client.repository.search.type.python_notebook.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/python_notebook', keyArgs] as const
}

export function getRepositorySearchTypePythonNotebookQueryOptions(
  options?: Parameters<typeof client.repository.search.type.python_notebook.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypePythonNotebookQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.python_notebook.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.python_notebook.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypePythonNotebookQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypePythonNotebookQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.python_notebook.get({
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

export function getRepositorySearchTypeSlackTeamQueryKey(
  options?: Parameters<typeof client.repository.search.type.slack_team.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/slack_team', keyArgs] as const
}

export function getRepositorySearchTypeSlackTeamQueryOptions(
  options?: Parameters<typeof client.repository.search.type.slack_team.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeSlackTeamQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.slack_team.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.slack_team.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeSlackTeamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeSlackTeamQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.slack_team.get({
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

export function getRepositorySearchTypeStatusboardQueryKey(
  options?: Parameters<typeof client.repository.search.type.statusboard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/statusboard', keyArgs] as const
}

export function getRepositorySearchTypeStatusboardQueryOptions(
  options?: Parameters<typeof client.repository.search.type.statusboard.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeStatusboardQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.statusboard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.statusboard.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeStatusboardQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeStatusboardQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.statusboard.get({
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

export function getRepositorySearchTypeSunrisesunsetQueryKey(
  options?: Parameters<typeof client.repository.search.type.sunrisesunset.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/sunrisesunset', keyArgs] as const
}

export function getRepositorySearchTypeSunrisesunsetQueryOptions(
  options?: Parameters<typeof client.repository.search.type.sunrisesunset.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeSunrisesunsetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.sunrisesunset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.sunrisesunset.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeSunrisesunsetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeSunrisesunsetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.sunrisesunset.get({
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

export function getRepositorySearchTypeTasksQueryKey(
  options?: Parameters<typeof client.repository.search.type.tasks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/tasks', keyArgs] as const
}

export function getRepositorySearchTypeTasksQueryOptions(
  options?: Parameters<typeof client.repository.search.type.tasks.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.tasks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.tasks.get({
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

export function getRepositorySearchTypeTmdbmoviesQueryKey(
  options?: Parameters<typeof client.repository.search.type.tmdbmovies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/tmdbmovies', keyArgs] as const
}

export function getRepositorySearchTypeTmdbmoviesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.tmdbmovies.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTmdbmoviesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.tmdbmovies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.tmdbmovies.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTmdbmoviesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTmdbmoviesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.tmdbmovies.get({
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

export function getRepositorySearchTypeTodoQueryKey(
  options?: Parameters<typeof client.repository.search.type.todo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/todo', keyArgs] as const
}

export function getRepositorySearchTypeTodoQueryOptions(
  options?: Parameters<typeof client.repository.search.type.todo.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTodoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.todo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.todo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.todo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTodoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.todo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeTodoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.todo.get({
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

export function getRepositorySearchTypeTripEventQueryKey(
  options?: Parameters<typeof client.repository.search.type.trip_event.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/trip_event', keyArgs] as const
}

export function getRepositorySearchTypeTripEventQueryOptions(
  options?: Parameters<typeof client.repository.search.type.trip_event.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTripEventQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.trip_event.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_event.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTripEventQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTripEventQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.trip_event.get({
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

export function getRepositorySearchTypeTripFlightQueryKey(
  options?: Parameters<typeof client.repository.search.type.trip_flight.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/trip_flight', keyArgs] as const
}

export function getRepositorySearchTypeTripFlightQueryOptions(
  options?: Parameters<typeof client.repository.search.type.trip_flight.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTripFlightQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.trip_flight.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_flight.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTripFlightQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTripFlightQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.trip_flight.get({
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

export function getRepositorySearchTypeTripHotelQueryKey(
  options?: Parameters<typeof client.repository.search.type.trip_hotel.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/trip_hotel', keyArgs] as const
}

export function getRepositorySearchTypeTripHotelQueryOptions(
  options?: Parameters<typeof client.repository.search.type.trip_hotel.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTripHotelQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.trip_hotel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_hotel.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTripHotelQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTripHotelQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.trip_hotel.get({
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

export function getRepositorySearchTypeTripReportQueryKey(
  options?: Parameters<typeof client.repository.search.type.trip_report.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/trip_report', keyArgs] as const
}

export function getRepositorySearchTypeTripReportQueryOptions(
  options?: Parameters<typeof client.repository.search.type.trip_report.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTripReportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.trip_report.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_report.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTripReportQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTripReportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.trip_report.get({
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

export function getRepositorySearchTypeTripTripQueryKey(
  options?: Parameters<typeof client.repository.search.type.trip_trip.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/trip_trip', keyArgs] as const
}

export function getRepositorySearchTypeTripTripQueryOptions(
  options?: Parameters<typeof client.repository.search.type.trip_trip.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTripTripQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.trip_trip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.trip_trip.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTripTripQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTripTripQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.trip_trip.get({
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

export function getRepositorySearchTypeTypeAwcMetarQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_awc_metar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_awc_metar', keyArgs] as const
}

export function getRepositorySearchTypeTypeAwcMetarQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_awc_metar.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeAwcMetarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_awc_metar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_awc_metar.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeAwcMetarQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeAwcMetarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_awc_metar.get({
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

export function getRepositorySearchTypeTypeBizStockseriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_biz_stockseries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_biz_stockseries', keyArgs] as const
}

export function getRepositorySearchTypeTypeBizStockseriesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_biz_stockseries.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeBizStockseriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_biz_stockseries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_biz_stockseries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeBizStockseriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeBizStockseriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_biz_stockseries.get({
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

export function getRepositorySearchTypeTypeBlsSeriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_bls_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_bls_series', keyArgs] as const
}

export function getRepositorySearchTypeTypeBlsSeriesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_bls_series.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeBlsSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_bls_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_bls_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeBlsSeriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeBlsSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_bls_series.get({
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

export function getRepositorySearchTypeTypeBlsSurveyQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_bls_survey.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_bls_survey', keyArgs] as const
}

export function getRepositorySearchTypeTypeBlsSurveyQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_bls_survey.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeBlsSurveyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_bls_survey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_bls_survey.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeBlsSurveyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeBlsSurveyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_bls_survey.get({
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

export function getRepositorySearchTypeTypeCensusAcsQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_census_acs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_census_acs', keyArgs] as const
}

export function getRepositorySearchTypeTypeCensusAcsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_census_acs.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeCensusAcsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_census_acs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_census_acs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeCensusAcsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeCensusAcsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_census_acs.get({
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

export function getRepositorySearchTypeTypeDaymetQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_daymet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_daymet', keyArgs] as const
}

export function getRepositorySearchTypeTypeDaymetQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_daymet.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeDaymetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_daymet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_daymet.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeDaymetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeDaymetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_daymet.get({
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

export function getRepositorySearchTypeTypeDbTableQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_db_table.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_db_table', keyArgs] as const
}

export function getRepositorySearchTypeTypeDbTableQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_db_table.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeDbTableQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_db_table.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_db_table.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeDbTableQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeDbTableQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_db_table.get({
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

export function getRepositorySearchTypeTypeDocumentCsvQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_document_csv.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_document_csv', keyArgs] as const
}

export function getRepositorySearchTypeTypeDocumentCsvQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_document_csv.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeDocumentCsvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_document_csv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_csv.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeDocumentCsvQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeDocumentCsvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_document_csv.get({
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

export function getRepositorySearchTypeTypeDocumentDocQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_document_doc.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_document_doc', keyArgs] as const
}

export function getRepositorySearchTypeTypeDocumentDocQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_document_doc.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeDocumentDocQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_document_doc.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_doc.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeDocumentDocQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeDocumentDocQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_document_doc.get({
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

export function getRepositorySearchTypeTypeDocumentHtmlQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_document_html.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_document_html', keyArgs] as const
}

export function getRepositorySearchTypeTypeDocumentHtmlQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_document_html.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeDocumentHtmlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_document_html.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_html.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeDocumentHtmlQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeDocumentHtmlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_document_html.get({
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

export function getRepositorySearchTypeTypeDocumentPdfQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_document_pdf.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_document_pdf', keyArgs] as const
}

export function getRepositorySearchTypeTypeDocumentPdfQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_document_pdf.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeDocumentPdfQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_document_pdf.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_pdf.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeDocumentPdfQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeDocumentPdfQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_document_pdf.get({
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

export function getRepositorySearchTypeTypeDocumentPptQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_document_ppt.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_document_ppt', keyArgs] as const
}

export function getRepositorySearchTypeTypeDocumentPptQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_document_ppt.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeDocumentPptQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_document_ppt.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_ppt.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeDocumentPptQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeDocumentPptQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_document_ppt.get({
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

export function getRepositorySearchTypeTypeDocumentXlsQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_document_xls.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_document_xls', keyArgs] as const
}

export function getRepositorySearchTypeTypeDocumentXlsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_document_xls.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeDocumentXlsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_document_xls.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_document_xls.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeDocumentXlsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeDocumentXlsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_document_xls.get({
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

export function getRepositorySearchTypeTypeDrilsdownCasestudyQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_drilsdown_casestudy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_drilsdown_casestudy', keyArgs] as const
}

export function getRepositorySearchTypeTypeDrilsdownCasestudyQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_drilsdown_casestudy.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeDrilsdownCasestudyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_drilsdown_casestudy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_drilsdown_casestudy.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeDrilsdownCasestudyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeDrilsdownCasestudyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_drilsdown_casestudy.get({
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

export function getRepositorySearchTypeTypeEdgarFilingQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_edgar_filing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_edgar_filing', keyArgs] as const
}

export function getRepositorySearchTypeTypeEdgarFilingQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_edgar_filing.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeEdgarFilingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_edgar_filing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_edgar_filing.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeEdgarFilingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeEdgarFilingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_edgar_filing.get({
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

export function getRepositorySearchTypeTypeEiaCategoryQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_eia_category.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_eia_category', keyArgs] as const
}

export function getRepositorySearchTypeTypeEiaCategoryQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_eia_category.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeEiaCategoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_eia_category.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_eia_category.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeEiaCategoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeEiaCategoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_eia_category.get({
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

export function getRepositorySearchTypeTypeEiaSeriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_eia_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_eia_series', keyArgs] as const
}

export function getRepositorySearchTypeTypeEiaSeriesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_eia_series.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeEiaSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_eia_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_eia_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeEiaSeriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeEiaSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_eia_series.get({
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

export function getRepositorySearchTypeTypeEsriFeatureserverQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_featureserver.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_featureserver', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriFeatureserverQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_esri_featureserver.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeEsriFeatureserverQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_esri_featureserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_featureserver.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeEsriFeatureserverQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeEsriFeatureserverQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_esri_featureserver.get({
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

export function getRepositorySearchTypeTypeEsriGeometryserverQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_geometryserver.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_geometryserver', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriGeometryserverQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_esri_geometryserver.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeEsriGeometryserverQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_esri_geometryserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_geometryserver.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeEsriGeometryserverQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeEsriGeometryserverQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_esri_geometryserver.get({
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

export function getRepositorySearchTypeTypeEsriGpserverQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_gpserver.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_gpserver', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriGpserverQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_esri_gpserver.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeEsriGpserverQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_esri_gpserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_gpserver.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeEsriGpserverQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeEsriGpserverQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_esri_gpserver.get({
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

export function getRepositorySearchTypeTypeEsriImageserverQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_imageserver.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_imageserver', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriImageserverQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_esri_imageserver.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeEsriImageserverQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_esri_imageserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_imageserver.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeEsriImageserverQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeEsriImageserverQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_esri_imageserver.get({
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

export function getRepositorySearchTypeTypeEsriLayerQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_layer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_layer', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriLayerQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_esri_layer.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeEsriLayerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_esri_layer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_layer.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeEsriLayerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeEsriLayerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_esri_layer.get({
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

export function getRepositorySearchTypeTypeEsriMapserverQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_mapserver.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_mapserver', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriMapserverQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_esri_mapserver.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeEsriMapserverQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_esri_mapserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_mapserver.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeEsriMapserverQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeEsriMapserverQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_esri_mapserver.get({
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

export function getRepositorySearchTypeTypeEsriRestfolderQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_restfolder.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_restfolder', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriRestfolderQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_esri_restfolder.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeEsriRestfolderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_esri_restfolder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_restfolder.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeEsriRestfolderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeEsriRestfolderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_esri_restfolder.get({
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

export function getRepositorySearchTypeTypeEsriRestserverQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_restserver.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_restserver', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriRestserverQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_esri_restserver.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeEsriRestserverQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_esri_restserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_restserver.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeEsriRestserverQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeEsriRestserverQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_esri_restserver.get({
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

export function getRepositorySearchTypeTypeEsriRestserviceQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_esri_restservice.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_esri_restservice', keyArgs] as const
}

export function getRepositorySearchTypeTypeEsriRestserviceQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_esri_restservice.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeEsriRestserviceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_esri_restservice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_esri_restservice.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeEsriRestserviceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeEsriRestserviceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_esri_restservice.get({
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

export function getRepositorySearchTypeTypeExtremesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_extremes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_extremes', keyArgs] as const
}

export function getRepositorySearchTypeTypeExtremesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_extremes.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeExtremesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_extremes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_extremes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeExtremesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeExtremesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_extremes.get({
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

export function getRepositorySearchTypeTypeFredCategoryQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_fred_category.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_fred_category', keyArgs] as const
}

export function getRepositorySearchTypeTypeFredCategoryQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_fred_category.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeFredCategoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_fred_category.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_fred_category.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeFredCategoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeFredCategoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_fred_category.get({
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

export function getRepositorySearchTypeTypeFredSeriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_fred_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_fred_series', keyArgs] as const
}

export function getRepositorySearchTypeTypeFredSeriesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_fred_series.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeFredSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_fred_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_fred_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeFredSeriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeFredSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_fred_series.get({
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

export function getRepositorySearchTypeTypeGtfsAgencyQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_agency.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_gtfs_agency', keyArgs] as const
}

export function getRepositorySearchTypeTypeGtfsAgencyQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_agency.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeGtfsAgencyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_gtfs_agency.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_agency.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeGtfsAgencyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeGtfsAgencyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_gtfs_agency.get({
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

export function getRepositorySearchTypeTypeGtfsRouteQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_route.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_gtfs_route', keyArgs] as const
}

export function getRepositorySearchTypeTypeGtfsRouteQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_route.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeGtfsRouteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_gtfs_route.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_route.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeGtfsRouteQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeGtfsRouteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_gtfs_route.get({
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

export function getRepositorySearchTypeTypeGtfsRoutesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_routes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_gtfs_routes', keyArgs] as const
}

export function getRepositorySearchTypeTypeGtfsRoutesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_routes.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeGtfsRoutesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_gtfs_routes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_routes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeGtfsRoutesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeGtfsRoutesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_gtfs_routes.get({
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

export function getRepositorySearchTypeTypeGtfsStopQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_stop.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_gtfs_stop', keyArgs] as const
}

export function getRepositorySearchTypeTypeGtfsStopQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_stop.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeGtfsStopQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_gtfs_stop.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stop.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeGtfsStopQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeGtfsStopQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_gtfs_stop.get({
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

export function getRepositorySearchTypeTypeGtfsStopsQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_stops.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_gtfs_stops', keyArgs] as const
}

export function getRepositorySearchTypeTypeGtfsStopsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_stops.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeGtfsStopsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_gtfs_stops.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_stops.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeGtfsStopsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeGtfsStopsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_gtfs_stops.get({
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

export function getRepositorySearchTypeTypeGtfsTripQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_trip.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_gtfs_trip', keyArgs] as const
}

export function getRepositorySearchTypeTypeGtfsTripQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_gtfs_trip.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeGtfsTripQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_gtfs_trip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_gtfs_trip.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeGtfsTripQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeGtfsTripQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_gtfs_trip.get({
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

export function getRepositorySearchTypeTypeHazarddataQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_hazarddata.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_hazarddata', keyArgs] as const
}

export function getRepositorySearchTypeTypeHazarddataQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_hazarddata.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeHazarddataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_hazarddata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_hazarddata.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeHazarddataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeHazarddataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_hazarddata.get({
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

export function getRepositorySearchTypeTypeHydroColoradoQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_hydro_colorado.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_hydro_colorado', keyArgs] as const
}

export function getRepositorySearchTypeTypeHydroColoradoQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_hydro_colorado.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeHydroColoradoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_hydro_colorado.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_hydro_colorado.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeHydroColoradoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeHydroColoradoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_hydro_colorado.get({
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

export function getRepositorySearchTypeTypeIdvBundleQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_idv_bundle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_idv_bundle', keyArgs] as const
}

export function getRepositorySearchTypeTypeIdvBundleQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_idv_bundle.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeIdvBundleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_idv_bundle.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_idv_bundle.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeIdvBundleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeIdvBundleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_idv_bundle.get({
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

export function getRepositorySearchTypeTypeImageQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_image.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_image', keyArgs] as const
}

export function getRepositorySearchTypeTypeImageQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_image.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeImageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_image.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_image.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeImageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeImageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_image.get({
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

export function getRepositorySearchTypeTypeImageAirportQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_image_airport.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_image_airport', keyArgs] as const
}

export function getRepositorySearchTypeTypeImageAirportQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_image_airport.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeImageAirportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_image_airport.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_image_airport.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeImageAirportQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeImageAirportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_image_airport.get({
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

export function getRepositorySearchTypeTypeImageWebcamQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_image_webcam.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_image_webcam', keyArgs] as const
}

export function getRepositorySearchTypeTypeImageWebcamQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_image_webcam.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeImageWebcamQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_image_webcam.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_image_webcam.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeImageWebcamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeImageWebcamQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_image_webcam.get({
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

export function getRepositorySearchTypeTypeMbQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_mb.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_mb', keyArgs] as const
}

export function getRepositorySearchTypeTypeMbQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_mb.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeMbQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_mb.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_mb.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeMbQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.type_mb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeMbQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_mb.get({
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

export function getRepositorySearchTypeTypeMbCollectionQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_mb_collection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_mb_collection', keyArgs] as const
}

export function getRepositorySearchTypeTypeMbCollectionQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_mb_collection.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeMbCollectionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_mb_collection.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_mb_collection.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeMbCollectionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeMbCollectionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_mb_collection.get({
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

export function getRepositorySearchTypeTypeMbPointBasicQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_mb_point_basic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_mb_point_basic', keyArgs] as const
}

export function getRepositorySearchTypeTypeMbPointBasicQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_mb_point_basic.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeMbPointBasicQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_mb_point_basic.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_mb_point_basic.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeMbPointBasicQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeMbPointBasicQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_mb_point_basic.get({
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

export function getRepositorySearchTypeTypeMetametaDictionaryQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_metameta_dictionary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_metameta_dictionary', keyArgs] as const
}

export function getRepositorySearchTypeTypeMetametaDictionaryQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_metameta_dictionary.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeMetametaDictionaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_metameta_dictionary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_metameta_dictionary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeMetametaDictionaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeMetametaDictionaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_metameta_dictionary.get({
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

export function getRepositorySearchTypeTypeMetametaFieldQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_metameta_field.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_metameta_field', keyArgs] as const
}

export function getRepositorySearchTypeTypeMetametaFieldQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_metameta_field.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeMetametaFieldQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_metameta_field.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_metameta_field.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeMetametaFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeMetametaFieldQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_metameta_field.get({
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

export function getRepositorySearchTypeTypeNasaamesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_nasaames.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_nasaames', keyArgs] as const
}

export function getRepositorySearchTypeTypeNasaamesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_nasaames.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeNasaamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_nasaames.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_nasaames.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeNasaamesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeNasaamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_nasaames.get({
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

export function getRepositorySearchTypeTypeNcssQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_ncss.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_ncss', keyArgs] as const
}

export function getRepositorySearchTypeTypeNcssQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_ncss.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeNcssQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_ncss.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_ncss.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeNcssQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeNcssQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_ncss.get({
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

export function getRepositorySearchTypeTypeNitfQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_nitf.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_nitf', keyArgs] as const
}

export function getRepositorySearchTypeTypeNitfQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_nitf.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeNitfQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_nitf.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_nitf.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeNitfQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeNitfQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_nitf.get({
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

export function getRepositorySearchTypeTypePointAmerifluxLevel2QueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ameriflux_level2.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ameriflux_level2', keyArgs] as const
}

export function getRepositorySearchTypeTypePointAmerifluxLevel2QueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_ameriflux_level2.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointAmerifluxLevel2QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_ameriflux_level2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ameriflux_level2.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ameriflux_level2.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointAmerifluxLevel2QueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointAmerifluxLevel2QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_ameriflux_level2.get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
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

export function getRepositorySearchTypeTypePointAmrcFinalQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_amrc_final.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointAmrcFinalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_amrc_final.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_final.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointAmrcFinalQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointAmrcFinalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_amrc_final.get({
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

export function getRepositorySearchTypeTypePointAmrcFreewaveQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_amrc_freewave.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_amrc_freewave', keyArgs] as const
}

export function getRepositorySearchTypeTypePointAmrcFreewaveQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_amrc_freewave.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointAmrcFreewaveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_amrc_freewave.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_amrc_freewave.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointAmrcFreewaveQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointAmrcFreewaveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_amrc_freewave.get({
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

export function getRepositorySearchTypeTypePointCzoQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_czo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_czo', keyArgs] as const
}

export function getRepositorySearchTypeTypePointCzoQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_czo.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointCzoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_czo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_czo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointCzoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointCzoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_czo.get({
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

export function getRepositorySearchTypeTypePointGcnetQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_gcnet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_gcnet', keyArgs] as const
}

export function getRepositorySearchTypeTypePointGcnetQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_gcnet.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointGcnetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_gcnet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_gcnet.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointGcnetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointGcnetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_gcnet.get({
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

export function getRepositorySearchTypeTypePointGeomagIaga2002QueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_geomag_iaga2002.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_geomag_iaga2002', keyArgs] as const
}

export function getRepositorySearchTypeTypePointGeomagIaga2002QueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_geomag_iaga2002.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointGeomagIaga2002QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_geomag_iaga2002.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_geomag_iaga2002.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_geomag_iaga2002.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointGeomagIaga2002QueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointGeomagIaga2002QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_geomag_iaga2002.get({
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

export function getRepositorySearchTypeTypePointHydroWatermlQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_hydro_waterml.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_hydro_waterml', keyArgs] as const
}

export function getRepositorySearchTypeTypePointHydroWatermlQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_hydro_waterml.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointHydroWatermlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_hydro_waterml.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_hydro_waterml.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointHydroWatermlQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointHydroWatermlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_hydro_waterml.get({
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

export function getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_icebridge_atm_icessn', keyArgs] as const
}

export function getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.repository.search.type.type_point_icebridge_atm_icessn.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_icessn.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointIcebridgeAtmIcessnQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.type_point_icebridge_atm_icessn.get({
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

export function getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_icebridge_atm_qfit', keyArgs] as const
}

export function getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_icebridge_atm_qfit.get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_icebridge_atm_qfit.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointIcebridgeAtmQfitQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.type_point_icebridge_atm_qfit.get({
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

export function getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryOptions(
  options?: Parameters<
    typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get
  >[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.repository.search.type.type_point_icebridge_mccords_irmcr2.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                typeof client.repository.search.type.type_point_icebridge_mccords_irmcr2.get
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.type_point_icebridge_mccords_irmcr2.get({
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

export function getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryOptions(
  options?: Parameters<
    typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get
  >[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.repository.search.type.type_point_icebridge_mccords_irmcr3.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                typeof client.repository.search.type.type_point_icebridge_mccords_irmcr3.get
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.type_point_icebridge_mccords_irmcr3.get({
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

export function getRepositorySearchTypeTypePointIcebridgeParisQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_icebridge_paris.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_icebridge_paris', keyArgs] as const
}

export function getRepositorySearchTypeTypePointIcebridgeParisQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_icebridge_paris.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointIcebridgeParisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_icebridge_paris.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_icebridge_paris.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_icebridge_paris.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointIcebridgeParisQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointIcebridgeParisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_icebridge_paris.get({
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

export function getRepositorySearchTypeTypePointIdvQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_idv.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_idv', keyArgs] as const
}

export function getRepositorySearchTypeTypePointIdvQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_idv.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointIdvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_idv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_idv.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointIdvQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointIdvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_idv.get({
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

export function getRepositorySearchTypeTypePointInlineQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_inline.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_inline', keyArgs] as const
}

export function getRepositorySearchTypeTypePointInlineQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_inline.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointInlineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_inline.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_inline.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointInlineQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointInlineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_inline.get({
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

export function getRepositorySearchTypeTypePointNcdcClimateQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ncdc_climate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ncdc_climate', keyArgs] as const
}

export function getRepositorySearchTypeTypePointNcdcClimateQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_ncdc_climate.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointNcdcClimateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_ncdc_climate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_ncdc_climate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointNcdcClimateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointNcdcClimateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_ncdc_climate.get({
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

export function getRepositorySearchTypeTypePointNetcdfQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_netcdf.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_netcdf', keyArgs] as const
}

export function getRepositorySearchTypeTypePointNetcdfQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_netcdf.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointNetcdfQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_netcdf.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_netcdf.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointNetcdfQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointNetcdfQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_netcdf.get({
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

export function getRepositorySearchTypeTypePointNoaaCarbonQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_noaa_carbon.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_noaa_carbon', keyArgs] as const
}

export function getRepositorySearchTypeTypePointNoaaCarbonQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_noaa_carbon.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointNoaaCarbonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_noaa_carbon.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_carbon.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointNoaaCarbonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointNoaaCarbonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_noaa_carbon.get({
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

export function getRepositorySearchTypeTypePointNoaaFlaskEventQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_noaa_flask_event.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_noaa_flask_event', keyArgs] as const
}

export function getRepositorySearchTypeTypePointNoaaFlaskEventQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_noaa_flask_event.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointNoaaFlaskEventQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_noaa_flask_event.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_noaa_flask_event.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_noaa_flask_event.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointNoaaFlaskEventQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointNoaaFlaskEventQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_noaa_flask_event.get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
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

export function getRepositorySearchTypeTypePointNoaaFlaskMonthQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_noaa_flask_month.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointNoaaFlaskMonthQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_noaa_flask_month.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_noaa_flask_month.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_noaa_flask_month.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointNoaaFlaskMonthQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointNoaaFlaskMonthQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_noaa_flask_month.get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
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

export function getRepositorySearchTypeTypePointNoaaMadisQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_noaa_madis.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointNoaaMadisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_noaa_madis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_madis.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointNoaaMadisQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointNoaaMadisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_noaa_madis.get({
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

export function getRepositorySearchTypeTypePointNoaaTowerQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_noaa_tower.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_noaa_tower', keyArgs] as const
}

export function getRepositorySearchTypeTypePointNoaaTowerQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_noaa_tower.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointNoaaTowerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_noaa_tower.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_noaa_tower.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointNoaaTowerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointNoaaTowerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_noaa_tower.get({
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

export function getRepositorySearchTypeTypePointOceanCnvQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_cnv.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ocean_cnv', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOceanCnvQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_cnv.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointOceanCnvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_ocean_cnv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_cnv.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointOceanCnvQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointOceanCnvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_ocean_cnv.get({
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

export function getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ocean_csv_sado_TTS', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_ocean_csv_sado_TTS.get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_TTS.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointOceanCsvSadoTTSQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.type_point_ocean_csv_sado_TTS.get({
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

export function getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ocean_csv_sado_meteo', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.repository.search.type.type_point_ocean_csv_sado_meteo.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ocean_csv_sado_meteo.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointOceanCsvSadoMeteoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.type_point_ocean_csv_sado_meteo.get({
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

export function getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryOptions(
  options?: Parameters<
    typeof client.repository.search.type.type_point_ocean_csv_sado_position.get
  >[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.repository.search.type.type_point_ocean_csv_sado_position.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                typeof client.repository.search.type.type_point_ocean_csv_sado_position.get
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointOceanCsvSadoPositionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.type_point_ocean_csv_sado_position.get({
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

export function getRepositorySearchTypeTypePointOceanNetcdfGliderQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ocean_netcdf_glider', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOceanNetcdfGliderQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointOceanNetcdfGliderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.repository.search.type.type_point_ocean_netcdf_glider.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_glider.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointOceanNetcdfGliderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointOceanNetcdfGliderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.type_point_ocean_netcdf_glider.get({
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

export function getRepositorySearchTypeTypePointOceanNetcdfTrackQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ocean_netcdf_track', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOceanNetcdfTrackQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointOceanNetcdfTrackQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_ocean_netcdf_track.get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_point_ocean_netcdf_track.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointOceanNetcdfTrackQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointOceanNetcdfTrackQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.type_point_ocean_netcdf_track.get({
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

export function getRepositorySearchTypeTypePointOceanOoiDmgxQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_ocean_ooi_dmgx', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOceanOoiDmgxQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointOceanOoiDmgxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_ocean_ooi_dmgx.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_ocean_ooi_dmgx.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointOceanOoiDmgxQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointOceanOoiDmgxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_ocean_ooi_dmgx.get({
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

export function getRepositorySearchTypeTypePointOpenaqQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_openaq.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_openaq', keyArgs] as const
}

export function getRepositorySearchTypeTypePointOpenaqQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_openaq.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointOpenaqQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_openaq.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_openaq.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointOpenaqQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointOpenaqQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_openaq.get({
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

export function getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryOptions(
  options?: Parameters<
    typeof client.repository.search.type.type_point_pbo_position_time_series.get
  >[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.repository.search.type.type_point_pbo_position_time_series.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                typeof client.repository.search.type.type_point_pbo_position_time_series.get
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointPboPositionTimeSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.type_point_pbo_position_time_series.get({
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

export function getRepositorySearchTypeTypePointSimpleRecordsQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_simple_records.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_simple_records', keyArgs] as const
}

export function getRepositorySearchTypeTypePointSimpleRecordsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_simple_records.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointSimpleRecordsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_simple_records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_simple_records.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_simple_records.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointSimpleRecordsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointSimpleRecordsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_simple_records.get({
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

export function getRepositorySearchTypeTypePointSnotelQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_snotel.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_snotel', keyArgs] as const
}

export function getRepositorySearchTypeTypePointSnotelQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_snotel.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointSnotelQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_snotel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_snotel.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointSnotelQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointSnotelQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_snotel.get({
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

export function getRepositorySearchTypeTypePointTextQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_text.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_text', keyArgs] as const
}

export function getRepositorySearchTypeTypePointTextQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_text.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointTextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_text.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_text.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointTextQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointTextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_text.get({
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

export function getRepositorySearchTypeTypePointWsbbGgpQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_point_wsbb_ggp.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_point_wsbb_ggp', keyArgs] as const
}

export function getRepositorySearchTypeTypePointWsbbGgpQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_point_wsbb_ggp.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePointWsbbGgpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_point_wsbb_ggp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_point_wsbb_ggp.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePointWsbbGgpQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePointWsbbGgpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_point_wsbb_ggp.get({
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

export function getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_psd_monthly_climate_index.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_psd_monthly_climate_index', keyArgs] as const
}

export function getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_psd_monthly_climate_index.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.repository.search.type.type_psd_monthly_climate_index.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_psd_monthly_climate_index.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.repository.search.type.type_psd_monthly_climate_index.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypePsdMonthlyClimateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.repository.search.type.type_psd_monthly_climate_index.get({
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

export function getRepositorySearchTypeTypeQuandlSeriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_quandl_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_quandl_series', keyArgs] as const
}

export function getRepositorySearchTypeTypeQuandlSeriesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_quandl_series.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeQuandlSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_quandl_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_quandl_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeQuandlSeriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeQuandlSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_quandl_series.get({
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

export function getRepositorySearchTypeTypeServiceGroupQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_service_group.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_service_group', keyArgs] as const
}

export function getRepositorySearchTypeTypeServiceGroupQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_service_group.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeServiceGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_service_group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_service_group.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeServiceGroupQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeServiceGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_service_group.get({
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

export function getRepositorySearchTypeTypeServiceLinkQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_service_link.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_service_link', keyArgs] as const
}

export function getRepositorySearchTypeTypeServiceLinkQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_service_link.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeServiceLinkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_service_link.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_service_link.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeServiceLinkQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeServiceLinkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_service_link.get({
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

export function getRepositorySearchTypeTypeSocrataSeriesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_socrata_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_socrata_series', keyArgs] as const
}

export function getRepositorySearchTypeTypeSocrataSeriesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_socrata_series.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeSocrataSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_socrata_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_socrata_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeSocrataSeriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeSocrataSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_socrata_series.get({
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

export function getRepositorySearchTypeTypeSoundingCodQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_sounding_cod.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_sounding_cod', keyArgs] as const
}

export function getRepositorySearchTypeTypeSoundingCodQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_sounding_cod.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeSoundingCodQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_sounding_cod.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_sounding_cod.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeSoundingCodQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeSoundingCodQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_sounding_cod.get({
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

export function getRepositorySearchTypeTypeSoundingFrdQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_sounding_frd.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_sounding_frd', keyArgs] as const
}

export function getRepositorySearchTypeTypeSoundingFrdQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_sounding_frd.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeSoundingFrdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_sounding_frd.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_sounding_frd.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeSoundingFrdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeSoundingFrdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_sounding_frd.get({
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

export function getRepositorySearchTypeTypeSoundingGsdQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_sounding_gsd.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_sounding_gsd', keyArgs] as const
}

export function getRepositorySearchTypeTypeSoundingGsdQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_sounding_gsd.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeSoundingGsdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_sounding_gsd.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_sounding_gsd.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeSoundingGsdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeSoundingGsdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_sounding_gsd.get({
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

export function getRepositorySearchTypeTypeSoundingWyomingQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_sounding_wyoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_sounding_wyoming', keyArgs] as const
}

export function getRepositorySearchTypeTypeSoundingWyomingQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_sounding_wyoming.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeSoundingWyomingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_sounding_wyoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_sounding_wyoming.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeSoundingWyomingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeSoundingWyomingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_sounding_wyoming.get({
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

export function getRepositorySearchTypeTypeTmyQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_tmy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_tmy', keyArgs] as const
}

export function getRepositorySearchTypeTypeTmyQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_tmy.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeTmyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_tmy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_tmy.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeTmyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeTmyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_tmy.get({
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

export function getRepositorySearchTypeTypeTweetQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_tweet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_tweet', keyArgs] as const
}

export function getRepositorySearchTypeTypeTweetQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_tweet.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeTweetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_tweet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_tweet.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeTweetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeTweetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_tweet.get({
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

export function getRepositorySearchTypeTypeUsgsGaugeQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_usgs_gauge.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_usgs_gauge', keyArgs] as const
}

export function getRepositorySearchTypeTypeUsgsGaugeQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_usgs_gauge.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeUsgsGaugeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_usgs_gauge.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_usgs_gauge.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeUsgsGaugeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeUsgsGaugeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_usgs_gauge.get({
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

export function getRepositorySearchTypeTypeVirtualQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_virtual.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_virtual', keyArgs] as const
}

export function getRepositorySearchTypeTypeVirtualQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_virtual.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeVirtualQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_virtual.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_virtual.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeVirtualQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeVirtualQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_virtual.get({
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

export function getRepositorySearchTypeTypeWmsCapabilitiesQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_wms_capabilities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_wms_capabilities', keyArgs] as const
}

export function getRepositorySearchTypeTypeWmsCapabilitiesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_wms_capabilities.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeWmsCapabilitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_wms_capabilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_wms_capabilities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeWmsCapabilitiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeWmsCapabilitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_wms_capabilities.get({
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

export function getRepositorySearchTypeTypeWmsLayerQueryKey(
  options?: Parameters<typeof client.repository.search.type.type_wms_layer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/type_wms_layer', keyArgs] as const
}

export function getRepositorySearchTypeTypeWmsLayerQueryOptions(
  options?: Parameters<typeof client.repository.search.type.type_wms_layer.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeTypeWmsLayerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.type_wms_layer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.type_wms_layer.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeTypeWmsLayerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeTypeWmsLayerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.type_wms_layer.get({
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

export function getRepositorySearchTypeUfoSightingsQueryKey(
  options?: Parameters<typeof client.repository.search.type.ufo_sightings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/ufo_sightings', keyArgs] as const
}

export function getRepositorySearchTypeUfoSightingsQueryOptions(
  options?: Parameters<typeof client.repository.search.type.ufo_sightings.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeUfoSightingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.ufo_sightings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.ufo_sightings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeUfoSightingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeUfoSightingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.ufo_sightings.get({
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

export function getRepositorySearchTypeUsPlacesQueryKey(
  options?: Parameters<typeof client.repository.search.type.us_places.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/us_places', keyArgs] as const
}

export function getRepositorySearchTypeUsPlacesQueryOptions(
  options?: Parameters<typeof client.repository.search.type.us_places.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeUsPlacesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.us_places.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.us_places.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeUsPlacesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeUsPlacesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.us_places.get({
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

export function getRepositorySearchTypeVoteYesnoQueryKey(
  options?: Parameters<typeof client.repository.search.type.vote_yesno.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/vote_yesno', keyArgs] as const
}

export function getRepositorySearchTypeVoteYesnoQueryOptions(
  options?: Parameters<typeof client.repository.search.type.vote_yesno.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeVoteYesnoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.vote_yesno.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.vote_yesno.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeVoteYesnoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeVoteYesnoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.vote_yesno.get({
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

export function getRepositorySearchTypeWeblogQueryKey(
  options?: Parameters<typeof client.repository.search.type.weblog.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/weblog', keyArgs] as const
}

export function getRepositorySearchTypeWeblogQueryOptions(
  options?: Parameters<typeof client.repository.search.type.weblog.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeWeblogQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.weblog.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.weblog.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeWeblogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repository.search.type.weblog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositorySearchTypeWeblogQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.weblog.get({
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

export function getRepositorySearchTypeWikipageQueryKey(
  options?: Parameters<typeof client.repository.search.type.wikipage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repository', '/repository/search/type/wikipage', keyArgs] as const
}

export function getRepositorySearchTypeWikipageQueryOptions(
  options?: Parameters<typeof client.repository.search.type.wikipage.get>[0],
) {
  return {
    queryKey: getRepositorySearchTypeWikipageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repository.search.type.wikipage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.repository.search.type.wikipage.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositorySearchTypeWikipageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getRepositorySearchTypeWikipageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repository.search.type.wikipage.get({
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
