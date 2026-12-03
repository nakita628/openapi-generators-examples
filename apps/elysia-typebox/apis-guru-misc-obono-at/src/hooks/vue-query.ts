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

export function getAuthQueryOptions(options?: Parameters<typeof client.auth.get>[0]) {
  return {
    queryKey: getAuthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuth<
  TData = Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.get({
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

export function getBelegeBelegUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.belege>[0]>,
) {
  return ['belege', '/belege/{belegUuid}', toValue(params)] as const
}

export function getBelegeBelegUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.belege>[0]>,
  options?: Parameters<ReturnType<typeof client.belege>['get']>[0],
) {
  return {
    queryKey: computed(() => getBelegeBelegUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .belege(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBelegeBelegUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.belege>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBelegeBelegUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.belege>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBelegeBelegUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .belege(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.export.csv.registrierkassen>[0]>,
  options?: Parameters<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'export',
    '/export/csv/registrierkassen/{registrierkasseUuid}/belege',
    toValue(params),
    keyArgs,
  ] as const
}

export function getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.export.csv.registrierkassen>[0]>,
  options?: Parameters<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.export.csv
        .registrierkassen(toValue(params))
        .belege.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.csv.registrierkassen>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getExportCsvRegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.export.csv
          .registrierkassen(toValue(params))
          .belege.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.export.dep131.registrierkassen>[0]>,
  options?: Parameters<
    ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'export',
    '/export/dep131/registrierkassen/{registrierkasseUuid}/belege',
    toValue(params),
    keyArgs,
  ] as const
}

export function getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.export.dep131.registrierkassen>[0]>,
  options?: Parameters<
    ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.export.dep131
        .registrierkassen(toValue(params))
        .belege.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.dep131.registrierkassen>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getExportDep131RegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.export.dep131
          .registrierkassen(toValue(params))
          .belege.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.export.dep7.registrierkassen>[0]>,
  options?: Parameters<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'export',
    '/export/dep7/registrierkassen/{registrierkasseUuid}/belege',
    toValue(params),
    keyArgs,
  ] as const
}

export function getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.export.dep7.registrierkassen>[0]>,
  options?: Parameters<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.export.dep7
        .registrierkassen(toValue(params))
        .belege.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.dep7.registrierkassen>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getExportDep7RegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.export.dep7
          .registrierkassen(toValue(params))
          .belege.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExportGobdRegistrierkassenRegistrierkasseUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.export.gobd.registrierkassen>[0]>,
  options?: Parameters<ReturnType<typeof client.export.gobd.registrierkassen>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'export',
    '/export/gobd/registrierkassen/{registrierkasseUuid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getExportGobdRegistrierkassenRegistrierkasseUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.export.gobd.registrierkassen>[0]>,
  options?: Parameters<ReturnType<typeof client.export.gobd.registrierkassen>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getExportGobdRegistrierkassenRegistrierkasseUuidQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.export.gobd
        .registrierkassen(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.gobd.registrierkassen>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExportGobdRegistrierkassenRegistrierkasseUuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getExportGobdRegistrierkassenRegistrierkasseUuidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.export.gobd
          .registrierkassen(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExportHtmlBelegeBelegUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.export.html.belege>[0]>,
) {
  return ['export', '/export/html/belege/{belegUuid}', toValue(params)] as const
}

export function getExportHtmlBelegeBelegUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.export.html.belege>[0]>,
  options?: Parameters<ReturnType<typeof client.export.html.belege>['get']>[0],
) {
  return {
    queryKey: computed(() => getExportHtmlBelegeBelegUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.export.html
        .belege(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.html.belege>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExportHtmlBelegeBelegUuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExportHtmlBelegeBelegUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.export.html
          .belege(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExportPdfBelegeBelegUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.export.pdf.belege>[0]>,
) {
  return ['export', '/export/pdf/belege/{belegUuid}', toValue(params)] as const
}

export function getExportPdfBelegeBelegUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.export.pdf.belege>[0]>,
  options?: Parameters<ReturnType<typeof client.export.pdf.belege>['get']>[0],
) {
  return {
    queryKey: computed(() => getExportPdfBelegeBelegUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.export.pdf
        .belege(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.pdf.belege>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExportPdfBelegeBelegUuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExportPdfBelegeBelegUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.export.pdf
          .belege(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExportQrBelegeBelegUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.export.qr.belege>[0]>,
) {
  return ['export', '/export/qr/belege/{belegUuid}', toValue(params)] as const
}

export function getExportQrBelegeBelegUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.export.qr.belege>[0]>,
  options?: Parameters<ReturnType<typeof client.export.qr.belege>['get']>[0],
) {
  return {
    queryKey: computed(() => getExportQrBelegeBelegUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.export.qr
        .belege(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.qr.belege>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExportQrBelegeBelegUuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExportQrBelegeBelegUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.export.qr
          .belege(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExportThermalPrintBelegeBelegUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.export)['thermal-print']['belege']>[0]>,
  options?: Parameters<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/thermal-print/belege/{belegUuid}', toValue(params), keyArgs] as const
}

export function getExportThermalPrintBelegeBelegUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.export)['thermal-print']['belege']>[0]>,
  options?: Parameters<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>[0],
) {
  return {
    queryKey: computed(() => getExportThermalPrintBelegeBelegUuidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.export['thermal-print']
        .belege(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.export)['thermal-print']['belege']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getExportThermalPrintBelegeBelegUuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExportThermalPrintBelegeBelegUuidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.export['thermal-print']
          .belege(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.export.xls.registrierkassen>[0]>,
  options?: Parameters<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'export',
    '/export/xls/registrierkassen/{registrierkasseUuid}/belege',
    toValue(params),
    keyArgs,
  ] as const
}

export function getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.export.xls.registrierkassen>[0]>,
  options?: Parameters<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.export.xls
        .registrierkassen(toValue(params))
        .belege.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.xls.registrierkassen>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getExportXlsRegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.export.xls
          .registrierkassen(toValue(params))
          .belege.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrierkassenRegistrierkasseUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
) {
  return ['registrierkassen', '/registrierkassen/{registrierkasseUuid}', toValue(params)] as const
}

export function getRegistrierkassenRegistrierkasseUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  options?: Parameters<ReturnType<typeof client.registrierkassen>['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrierkassenRegistrierkasseUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrierkassen(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrierkassenRegistrierkasseUuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRegistrierkassenRegistrierkasseUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrierkassen(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>) {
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
      const { data, error } = await client
        .registrierkassen(toValue(params))
        .abschluss.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  options: Parameters<ReturnType<typeof client.registrierkassen>['belege']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'registrierkassen',
    '/registrierkassen/{registrierkasseUuid}/belege',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRegistrierkassenRegistrierkasseUuidBelegeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  options: Parameters<ReturnType<typeof client.registrierkassen>['belege']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrierkassen(toValue(params))
        .belege.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrierkassenRegistrierkasseUuidBelegeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRegistrierkassenRegistrierkasseUuidBelegeQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrierkassen(toValue(params))
          .belege.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0]>,
) {
  return [
    'registrierkassen',
    '/registrierkassen/{registrierkasseUuid}/belege/{belegUuid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrierkassen(toValue(params))
        .belege(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrierkassen(toValue(params))
          .belege(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0]>,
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
        .registrierkassen(toValue(params))
        .belege(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
) {
  return [
    'registrierkassen',
    '/registrierkassen/{registrierkasseUuid}/dep',
    toValue(params),
  ] as const
}

export function getRegistrierkassenRegistrierkasseUuidDepQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  options?: Parameters<ReturnType<typeof client.registrierkassen>['dep']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrierkassenRegistrierkasseUuidDepQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrierkassen(toValue(params))
        .dep.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrierkassenRegistrierkasseUuidDepQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRegistrierkassenRegistrierkasseUuidDepQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrierkassen(toValue(params))
          .dep.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  options?: Parameters<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'registrierkassen',
    '/registrierkassen/{registrierkasseUuid}/monatsbelege',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  options?: Parameters<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrierkassen(toValue(params))
        .monatsbelege.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrierkassen>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRegistrierkassenRegistrierkasseUuidMonatsbelegeQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrierkassen(toValue(params))
          .monatsbelege.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
