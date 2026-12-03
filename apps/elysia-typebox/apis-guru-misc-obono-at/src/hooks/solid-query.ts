import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createAuth<
  TData = Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAuthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.belege>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBelegeBelegUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.belege>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBelegeBelegUuidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createExportCsvRegistrierkassenRegistrierkasseUuidBelege<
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
  params: () => Parameters<typeof client.export.csv.registrierkassen>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createExportDep131RegistrierkassenRegistrierkasseUuidBelege<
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
  params: () => Parameters<typeof client.export.dep131.registrierkassen>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createExportDep7RegistrierkassenRegistrierkasseUuidBelege<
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
  params: () => Parameters<typeof client.export.dep7.registrierkassen>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createExportGobdRegistrierkassenRegistrierkasseUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.export.gobd.registrierkassen>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportGobdRegistrierkassenRegistrierkasseUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.gobd.registrierkassen>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExportGobdRegistrierkassenRegistrierkasseUuidQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createExportHtmlBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.export.html.belege>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportHtmlBelegeBelegUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.html.belege>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExportHtmlBelegeBelegUuidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createExportPdfBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.export.pdf.belege>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportPdfBelegeBelegUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.pdf.belege>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExportPdfBelegeBelegUuidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createExportQrBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.export.qr.belege>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportQrBelegeBelegUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.qr.belege>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExportQrBelegeBelegUuidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createExportThermalPrintBelegeBelegUuid<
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
  params: () => Parameters<(typeof client.export)['thermal-print']['belege']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportThermalPrintBelegeBelegUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExportThermalPrintBelegeBelegUuidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createExportXlsRegistrierkassenRegistrierkasseUuidBelege<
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
  params: () => Parameters<typeof client.export.xls.registrierkassen>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRegistrierkassenRegistrierkasseUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrierkassen>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrierkassenRegistrierkasseUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrierkassen>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrierkassenRegistrierkasseUuidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostRegistrierkassenRegistrierkasseUuidAbschluss<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['abschluss']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registrierkassen>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRegistrierkassenRegistrierkasseUuidAbschlussMutationOptions<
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

export function createRegistrierkassenRegistrierkasseUuidBelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrierkassen>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.registrierkassen>['belege']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRegistrierkassenRegistrierkasseUuidBelegeQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRegistrierkassenRegistrierkasseUuidBelegeBelegUuid<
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
  params: () => Parameters<typeof client.registrierkassen>[0],
  params2: () => Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutRegistrierkassenRegistrierkasseUuidBelegeBelegUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registrierkassen>[0],
  params2: () => Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPutRegistrierkassenRegistrierkasseUuidBelegeBelegUuidMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createRegistrierkassenRegistrierkasseUuidDep<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrierkassen>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrierkassenRegistrierkasseUuidDepQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrierkassen>['dep']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrierkassenRegistrierkasseUuidDepQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createRegistrierkassenRegistrierkasseUuidMonatsbelege<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrierkassen>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
