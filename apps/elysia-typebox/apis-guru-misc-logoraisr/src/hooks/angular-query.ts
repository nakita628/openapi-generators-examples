import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getPreviewsKey() {
  return ['previews'] as const
}

export function getProcessesKey() {
  return ['processes'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getReportsKey() {
  return ['reports'] as const
}

export function getResultsKey() {
  return ['results'] as const
}

export function getUploadsKey() {
  return ['uploads'] as const
}

export function getPreviewsFileIdIndexQueryKey(params: Parameters<typeof client.previews>[0]) {
  return ['previews', '/previews/{file_id}/', params] as const
}

export function getPreviewsFileIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.previews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.previews>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.previews>[0],
  options?: Parameters<ReturnType<typeof client.previews>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.previews>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreviewsFileIdIndexQueryKey>
  >({
    queryKey: getPreviewsFileIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .previews(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPreviewsFileIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.previews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.previews>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.previews>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.previews>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreviewsFileIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.previews>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreviewsFileIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getProcessesIndexQueryKey() {
  return ['processes', '/processes/'] as const
}

export function getProcessesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.processes.get>>['error'], null>,
>(options?: Parameters<typeof client.processes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProcessesIndexQueryKey>
  >({
    queryKey: getProcessesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.processes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProcessesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.processes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProcessesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.processes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProcessesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getProjectsIndexQueryKey() {
  return ['projects', '/projects/'] as const
}

export function getProjectsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIndexQueryKey>
  >({
    queryKey: getProjectsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProjectsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostProjectsIndexMutationKey() {
  return ['projects', '/projects/', 'POST'] as const
}

export function getPostProjectsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.projects.post>[0]
      options?: Parameters<typeof client.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProjectsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.projects.post>[0]
          options?: Parameters<typeof client.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProjectsIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProjectsProjectNumberIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{project_number}/', params] as const
}

export function getProjectsProjectNumberIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectNumberIndexQueryKey>
  >({
    queryKey: getProjectsProjectNumberIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProjectsProjectNumberIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectNumberIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsProjectNumberIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getReportsIndexQueryKey() {
  return ['reports', '/reports/'] as const
}

export function getReportsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(options?: Parameters<typeof client.reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsIndexQueryKey>
  >({
    queryKey: getReportsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostReportsIndexMutationKey() {
  return ['reports', '/reports/', 'POST'] as const
}

export function getPostReportsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reports.post>[0]
      options?: Parameters<typeof client.reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostReportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reports.post>[0]
          options?: Parameters<typeof client.reports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostReportsIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getReportsReportNumberIndexQueryKey(params: Parameters<typeof client.reports>[0]) {
  return ['reports', '/reports/{report_number}/', params] as const
}

export function getReportsReportNumberIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reports>[0],
  options?: Parameters<ReturnType<typeof client.reports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsReportNumberIndexQueryKey>
  >({
    queryKey: getReportsReportNumberIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReportsReportNumberIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.reports>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsReportNumberIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReportsReportNumberIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getResultsResultFileIdIndexQueryKey(params: Parameters<typeof client.results>[0]) {
  return ['results', '/results/{result_file_id}/', params] as const
}

export function getResultsResultFileIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.results>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.results>[0],
  options?: Parameters<ReturnType<typeof client.results>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.results>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getResultsResultFileIdIndexQueryKey>
  >({
    queryKey: getResultsResultFileIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .results(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectResultsResultFileIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.results>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.results>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.results>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResultsResultFileIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.results>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getResultsResultFileIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostUploadsIndexMutationKey() {
  return ['uploads', '/uploads/', 'POST'] as const
}

export function getPostUploadsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.uploads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.uploads.post>[0]
      options?: Parameters<typeof client.uploads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUploadsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.uploads.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.uploads.post>[0]
          options?: Parameters<typeof client.uploads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUploadsIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
