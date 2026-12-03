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

export function getAuthKey() {
  return ['auth'] as const
}

export function getBelegeKey() {
  return ['belege'] as const
}

export function getExportKey() {
  return ['export'] as const
}

export function getRegistrierkassenKey() {
  return ['registrierkassen'] as const
}

export function getAuthQueryKey() {
  return ['auth', '/auth'] as const
}

export function getAuthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthQueryKey>
  >({
    queryKey: getAuthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuth<
  TData = Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuth<
  TData = Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBelegeBelegUuidQueryKey(params: Parameters<typeof client.belege>[0]) {
  return ['belege', '/belege/{belegUuid}', params] as const
}

export function getBelegeBelegUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.belege>[0],
  options?: Parameters<ReturnType<typeof client.belege>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBelegeBelegUuidQueryKey>
  >({
    queryKey: getBelegeBelegUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .belege(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.belege>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBelegeBelegUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.belege>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBelegeBelegUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.belege>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBelegeBelegUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.belege>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBelegeBelegUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryKey(
  params: Parameters<typeof client.export.csv.registrierkassen>[0],
  options?: Parameters<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'export',
    '/export/csv/registrierkassen/{registrierkasseUuid}/belege',
    params,
    keyArgs,
  ] as const
}

export function getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.csv.registrierkassen>[0],
  options?: Parameters<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
  >({
    queryKey: getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.csv
        .registrierkassen(params)
        .belege.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportCsvRegistrierkassenRegistrierkasseUuidBelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.csv.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportCsvRegistrierkassenRegistrierkasseUuidBelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.csv.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryKey(
  params: Parameters<typeof client.export.dep131.registrierkassen>[0],
  options?: Parameters<
    ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'export',
    '/export/dep131/registrierkassen/{registrierkasseUuid}/belege',
    params,
    keyArgs,
  ] as const
}

export function getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.dep131.registrierkassen>[0],
  options?: Parameters<
    ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryKey>
  >({
    queryKey: getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.dep131
        .registrierkassen(params)
        .belege.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportDep131RegistrierkassenRegistrierkasseUuidBelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.dep131.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportDep131RegistrierkassenRegistrierkasseUuidBelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.dep131.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryKey(
  params: Parameters<typeof client.export.dep7.registrierkassen>[0],
  options?: Parameters<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'export',
    '/export/dep7/registrierkassen/{registrierkasseUuid}/belege',
    params,
    keyArgs,
  ] as const
}

export function getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.dep7.registrierkassen>[0],
  options?: Parameters<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryKey>
  >({
    queryKey: getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.dep7
        .registrierkassen(params)
        .belege.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportDep7RegistrierkassenRegistrierkasseUuidBelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.dep7.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportDep7RegistrierkassenRegistrierkasseUuidBelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.dep7.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportGobdRegistrierkassenRegistrierkasseUuidQueryKey(
  params: Parameters<typeof client.export.gobd.registrierkassen>[0],
  options?: Parameters<ReturnType<typeof client.export.gobd.registrierkassen>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/gobd/registrierkassen/{registrierkasseUuid}', params, keyArgs] as const
}

export function getExportGobdRegistrierkassenRegistrierkasseUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.gobd.registrierkassen>[0],
  options?: Parameters<ReturnType<typeof client.export.gobd.registrierkassen>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportGobdRegistrierkassenRegistrierkasseUuidQueryKey>
  >({
    queryKey: getExportGobdRegistrierkassenRegistrierkasseUuidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.gobd
        .registrierkassen(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportGobdRegistrierkassenRegistrierkasseUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.gobd.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportGobdRegistrierkassenRegistrierkasseUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.gobd.registrierkassen>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportGobdRegistrierkassenRegistrierkasseUuidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportGobdRegistrierkassenRegistrierkasseUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.gobd.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportGobdRegistrierkassenRegistrierkasseUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.gobd.registrierkassen>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportGobdRegistrierkassenRegistrierkasseUuidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportHtmlBelegeBelegUuidQueryKey(
  params: Parameters<typeof client.export.html.belege>[0],
) {
  return ['export', '/export/html/belege/{belegUuid}', params] as const
}

export function getExportHtmlBelegeBelegUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.html.belege>[0],
  options?: Parameters<ReturnType<typeof client.export.html.belege>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportHtmlBelegeBelegUuidQueryKey>
  >({
    queryKey: getExportHtmlBelegeBelegUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.html
        .belege(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportHtmlBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.html.belege>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportHtmlBelegeBelegUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.html.belege>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportHtmlBelegeBelegUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportHtmlBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.html.belege>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportHtmlBelegeBelegUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.html.belege>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportHtmlBelegeBelegUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportPdfBelegeBelegUuidQueryKey(
  params: Parameters<typeof client.export.pdf.belege>[0],
) {
  return ['export', '/export/pdf/belege/{belegUuid}', params] as const
}

export function getExportPdfBelegeBelegUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.pdf.belege>[0],
  options?: Parameters<ReturnType<typeof client.export.pdf.belege>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportPdfBelegeBelegUuidQueryKey>
  >({
    queryKey: getExportPdfBelegeBelegUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.pdf
        .belege(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportPdfBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.pdf.belege>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportPdfBelegeBelegUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.pdf.belege>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportPdfBelegeBelegUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportPdfBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.pdf.belege>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportPdfBelegeBelegUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.pdf.belege>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportPdfBelegeBelegUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportQrBelegeBelegUuidQueryKey(
  params: Parameters<typeof client.export.qr.belege>[0],
) {
  return ['export', '/export/qr/belege/{belegUuid}', params] as const
}

export function getExportQrBelegeBelegUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.qr.belege>[0],
  options?: Parameters<ReturnType<typeof client.export.qr.belege>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportQrBelegeBelegUuidQueryKey>
  >({
    queryKey: getExportQrBelegeBelegUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.qr
        .belege(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportQrBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.qr.belege>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportQrBelegeBelegUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.qr.belege>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportQrBelegeBelegUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportQrBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.qr.belege>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportQrBelegeBelegUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.qr.belege>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportQrBelegeBelegUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportThermalPrintBelegeBelegUuidQueryKey(
  params: Parameters<(typeof client.export)['thermal-print']['belege']>[0],
  options?: Parameters<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/thermal-print/belege/{belegUuid}', params, keyArgs] as const
}

export function getExportThermalPrintBelegeBelegUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.export)['thermal-print']['belege']>[0],
  options?: Parameters<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportThermalPrintBelegeBelegUuidQueryKey>
  >({
    queryKey: getExportThermalPrintBelegeBelegUuidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export['thermal-print']
        .belege(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportThermalPrintBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.export)['thermal-print']['belege']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportThermalPrintBelegeBelegUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportThermalPrintBelegeBelegUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportThermalPrintBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.export)['thermal-print']['belege']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportThermalPrintBelegeBelegUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportThermalPrintBelegeBelegUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryKey(
  params: Parameters<typeof client.export.xls.registrierkassen>[0],
  options?: Parameters<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'export',
    '/export/xls/registrierkassen/{registrierkasseUuid}/belege',
    params,
    keyArgs,
  ] as const
}

export function getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.xls.registrierkassen>[0],
  options?: Parameters<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
  >({
    queryKey: getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.xls
        .registrierkassen(params)
        .belege.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportXlsRegistrierkassenRegistrierkasseUuidBelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.xls.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportXlsRegistrierkassenRegistrierkasseUuidBelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.xls.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRegistrierkassenRegistrierkasseUuidQueryKey(
  params: Parameters<typeof client.registrierkassen>[0],
) {
  return ['registrierkassen', '/registrierkassen/{registrierkasseUuid}', params] as const
}

export function getRegistrierkassenRegistrierkasseUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: Parameters<ReturnType<typeof client.registrierkassen>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrierkassenRegistrierkasseUuidQueryKey>
  >({
    queryKey: getRegistrierkassenRegistrierkasseUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrierkassen(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRegistrierkassenRegistrierkasseUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrierkassenRegistrierkasseUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrierkassen>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRegistrierkassenRegistrierkasseUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrierkassenRegistrierkasseUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrierkassenRegistrierkasseUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrierkassen>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrierkassenRegistrierkasseUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRegistrierkassenRegistrierkasseUuidAbschlussMutationKey() {
  return ['registrierkassen', '/registrierkassen/{registrierkasseUuid}/abschluss', 'POST'] as const
}

export function getPostRegistrierkassenRegistrierkasseUuidAbschlussMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['abschluss']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.registrierkassen>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['abschluss']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.registrierkassen>['abschluss']['post']>[0]
      options?: Parameters<ReturnType<typeof client.registrierkassen>['abschluss']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegistrierkassenRegistrierkasseUuidAbschlussMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registrierkassen(params).abschluss.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegistrierkassenRegistrierkasseUuidAbschluss<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['abschluss']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['abschluss']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.registrierkassen>['abschluss']['post']>[0]
          options?: Parameters<ReturnType<typeof client.registrierkassen>['abschluss']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegistrierkassenRegistrierkasseUuidAbschlussMutationOptions<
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

export function getRegistrierkassenRegistrierkasseUuidBelegeQueryKey(
  params: Parameters<typeof client.registrierkassen>[0],
  options: Parameters<ReturnType<typeof client.registrierkassen>['belege']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'registrierkassen',
    '/registrierkassen/{registrierkasseUuid}/belege',
    params,
    keyArgs,
  ] as const
}

export function getRegistrierkassenRegistrierkasseUuidBelegeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options: Parameters<ReturnType<typeof client.registrierkassen>['belege']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
  >({
    queryKey: getRegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrierkassen(params)
        .belege.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRegistrierkassenRegistrierkasseUuidBelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.registrierkassen>['belege']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getRegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrierkassenRegistrierkasseUuidBelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.registrierkassen>['belege']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getRegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryKey(
  params: Parameters<typeof client.registrierkassen>[0],
  params2: Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0],
) {
  return [
    'registrierkassen',
    '/registrierkassen/{registrierkasseUuid}/belege/{belegUuid}',
    params,
    params2,
  ] as const
}

export function getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  params2: Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryKey>
  >({
    queryKey: getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrierkassen(params)
        .belege(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRegistrierkassenRegistrierkasseUuidBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  params2: Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrierkassenRegistrierkasseUuidBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  params2: Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutRegistrierkassenRegistrierkasseUuidBelegeBelegUuidMutationKey() {
  return [
    'registrierkassen',
    '/registrierkassen/{registrierkasseUuid}/belege/{belegUuid}',
    'PUT',
  ] as const
}

export function getPutRegistrierkassenRegistrierkasseUuidBelegeBelegUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  params2: Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRegistrierkassenRegistrierkasseUuidBelegeBelegUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .registrierkassen(params)
        .belege(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRegistrierkassenRegistrierkasseUuidBelegeBelegUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  params2: Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']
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
  const mutationDefaults = getPutRegistrierkassenRegistrierkasseUuidBelegeBelegUuidMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRegistrierkassenRegistrierkasseUuidDepQueryKey(
  params: Parameters<typeof client.registrierkassen>[0],
) {
  return ['registrierkassen', '/registrierkassen/{registrierkasseUuid}/dep', params] as const
}

export function getRegistrierkassenRegistrierkasseUuidDepQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: Parameters<ReturnType<typeof client.registrierkassen>['dep']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrierkassenRegistrierkasseUuidDepQueryKey>
  >({
    queryKey: getRegistrierkassenRegistrierkasseUuidDepQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrierkassen(params)
        .dep.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRegistrierkassenRegistrierkasseUuidDep<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrierkassenRegistrierkasseUuidDepQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrierkassen>['dep']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRegistrierkassenRegistrierkasseUuidDepQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrierkassenRegistrierkasseUuidDep<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrierkassenRegistrierkasseUuidDepQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrierkassen>['dep']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrierkassenRegistrierkasseUuidDepQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryKey(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: Parameters<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'registrierkassen',
    '/registrierkassen/{registrierkasseUuid}/monatsbelege',
    params,
    keyArgs,
  ] as const
}

export function getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: Parameters<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryKey>
  >({
    queryKey: getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrierkassen(params)
        .monatsbelege.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRegistrierkassenRegistrierkasseUuidMonatsbelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrierkassenRegistrierkasseUuidMonatsbelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
