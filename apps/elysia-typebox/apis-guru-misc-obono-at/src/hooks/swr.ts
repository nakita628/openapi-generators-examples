import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAuthKey() {
  return ['auth', '/auth'] as const
}

export function useGetAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetAuthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetAuthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBelegeBelegUuidKey(params: Parameters<typeof client.belege>[0]) {
  return ['belege', '/belege/{belegUuid}', params] as const
}

export function useGetBelegeBelegUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.belege>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.belege>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBelegeBelegUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.belege(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBelegeBelegUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.belege>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.belege>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBelegeBelegUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.belege(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExportCsvRegistrierkassenRegistrierkasseUuidBelegeKey(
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

export function useGetExportCsvRegistrierkassenRegistrierkasseUuidBelege<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.csv.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportCsvRegistrierkassenRegistrierkasseUuidBelegeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.csv
          .registrierkassen(params)
          .belege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExportCsvRegistrierkassenRegistrierkasseUuidBelege<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.csv.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportCsvRegistrierkassenRegistrierkasseUuidBelegeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.csv.registrierkassen>['belege']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.csv
          .registrierkassen(params)
          .belege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExportDep131RegistrierkassenRegistrierkasseUuidBelegeKey(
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

export function useGetExportDep131RegistrierkassenRegistrierkasseUuidBelege<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.dep131.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportDep131RegistrierkassenRegistrierkasseUuidBelegeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.dep131
          .registrierkassen(params)
          .belege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExportDep131RegistrierkassenRegistrierkasseUuidBelege<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.dep131.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportDep131RegistrierkassenRegistrierkasseUuidBelegeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.export.dep131.registrierkassen>['belege']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.dep131
          .registrierkassen(params)
          .belege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExportDep7RegistrierkassenRegistrierkasseUuidBelegeKey(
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

export function useGetExportDep7RegistrierkassenRegistrierkasseUuidBelege<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.dep7.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportDep7RegistrierkassenRegistrierkasseUuidBelegeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.dep7
          .registrierkassen(params)
          .belege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExportDep7RegistrierkassenRegistrierkasseUuidBelege<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.dep7.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportDep7RegistrierkassenRegistrierkasseUuidBelegeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.export.dep7.registrierkassen>['belege']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.dep7
          .registrierkassen(params)
          .belege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExportGobdRegistrierkassenRegistrierkasseUuidKey(
  params: Parameters<typeof client.export.gobd.registrierkassen>[0],
  options?: Parameters<ReturnType<typeof client.export.gobd.registrierkassen>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/gobd/registrierkassen/{registrierkasseUuid}', params, keyArgs] as const
}

export function useGetExportGobdRegistrierkassenRegistrierkasseUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.gobd.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.gobd.registrierkassen>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportGobdRegistrierkassenRegistrierkasseUuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.gobd.registrierkassen(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExportGobdRegistrierkassenRegistrierkasseUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.gobd.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.gobd.registrierkassen>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportGobdRegistrierkassenRegistrierkasseUuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.gobd.registrierkassen>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.gobd.registrierkassen(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExportHtmlBelegeBelegUuidKey(
  params: Parameters<typeof client.export.html.belege>[0],
) {
  return ['export', '/export/html/belege/{belegUuid}', params] as const
}

export function useGetExportHtmlBelegeBelegUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.html.belege>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.html.belege>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportHtmlBelegeBelegUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.html.belege(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExportHtmlBelegeBelegUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.html.belege>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.html.belege>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportHtmlBelegeBelegUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.html.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.html.belege(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExportPdfBelegeBelegUuidKey(
  params: Parameters<typeof client.export.pdf.belege>[0],
) {
  return ['export', '/export/pdf/belege/{belegUuid}', params] as const
}

export function useGetExportPdfBelegeBelegUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.pdf.belege>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.pdf.belege>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportPdfBelegeBelegUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.pdf.belege(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExportPdfBelegeBelegUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.pdf.belege>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.pdf.belege>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportPdfBelegeBelegUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.pdf.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.pdf.belege(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExportQrBelegeBelegUuidKey(
  params: Parameters<typeof client.export.qr.belege>[0],
) {
  return ['export', '/export/qr/belege/{belegUuid}', params] as const
}

export function useGetExportQrBelegeBelegUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.qr.belege>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.qr.belege>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportQrBelegeBelegUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.qr.belege(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExportQrBelegeBelegUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.qr.belege>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.qr.belege>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportQrBelegeBelegUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.qr.belege>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.qr.belege(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExportThermalPrintBelegeBelegUuidKey(
  params: Parameters<(typeof client.export)['thermal-print']['belege']>[0],
  options?: Parameters<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/thermal-print/belege/{belegUuid}', params, keyArgs] as const
}

export function useGetExportThermalPrintBelegeBelegUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.export)['thermal-print']['belege']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportThermalPrintBelegeBelegUuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export['thermal-print']
          .belege(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExportThermalPrintBelegeBelegUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.export)['thermal-print']['belege']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportThermalPrintBelegeBelegUuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.export)['thermal-print']['belege']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export['thermal-print']
          .belege(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExportXlsRegistrierkassenRegistrierkasseUuidBelegeKey(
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

export function useGetExportXlsRegistrierkassenRegistrierkasseUuidBelege<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.xls.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportXlsRegistrierkassenRegistrierkasseUuidBelegeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.xls
          .registrierkassen(params)
          .belege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExportXlsRegistrierkassenRegistrierkasseUuidBelege<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.xls.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportXlsRegistrierkassenRegistrierkasseUuidBelegeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.xls.registrierkassen>['belege']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.xls
          .registrierkassen(params)
          .belege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRegistrierkassenRegistrierkasseUuidKey(
  params: Parameters<typeof client.registrierkassen>[0],
) {
  return ['registrierkassen', '/registrierkassen/{registrierkasseUuid}', params] as const
}

export function useGetRegistrierkassenRegistrierkasseUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registrierkassen>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrierkassenRegistrierkasseUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registrierkassen(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistrierkassenRegistrierkasseUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registrierkassen>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrierkassenRegistrierkasseUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registrierkassen(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRegistrierkassenRegistrierkasseUuidAbschlussKey() {
  return ['registrierkassen', '/registrierkassen/{registrierkasseUuid}/abschluss', 'POST'] as const
}

export function usePostRegistrierkassenRegistrierkasseUuidAbschluss<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['abschluss']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['abschluss']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registrierkassen>['abschluss']['post']>[0]
        options?: Parameters<ReturnType<typeof client.registrierkassen>['abschluss']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegistrierkassenRegistrierkasseUuidAbschlussKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['abschluss']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registrierkassen>['abschluss']['post']>[0]
        options?: Parameters<ReturnType<typeof client.registrierkassen>['abschluss']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.registrierkassen>['abschluss']['post']>[0]
            options?: Parameters<ReturnType<typeof client.registrierkassen>['abschluss']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .registrierkassen(params)
          .abschluss.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRegistrierkassenRegistrierkasseUuidBelegeKey(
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

export function useGetRegistrierkassenRegistrierkasseUuidBelege<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.registrierkassen>['belege']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrierkassenRegistrierkasseUuidBelegeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registrierkassen(params).belege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistrierkassenRegistrierkasseUuidBelege<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.registrierkassen>['belege']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrierkassenRegistrierkasseUuidBelegeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['belege']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registrierkassen(params).belege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRegistrierkassenRegistrierkasseUuidBelegeBelegUuidKey(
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

export function useGetRegistrierkassenRegistrierkasseUuidBelegeBelegUuid<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrierkassenRegistrierkasseUuidBelegeBelegUuidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .registrierkassen(params)
          .belege(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistrierkassenRegistrierkasseUuidBelegeBelegUuid<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrierkassenRegistrierkasseUuidBelegeBelegUuidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .registrierkassen(params)
          .belege(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRegistrierkassenRegistrierkasseUuidBelegeBelegUuidKey() {
  return [
    'registrierkassen',
    '/registrierkassen/{registrierkasseUuid}/belege/{belegUuid}',
    'PUT',
  ] as const
}

export function usePutRegistrierkassenRegistrierkasseUuidBelegeBelegUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  params2: Parameters<ReturnType<typeof client.registrierkassen>['belege']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRegistrierkassenRegistrierkasseUuidBelegeBelegUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.registrierkassen>['belege']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .registrierkassen(params)
          .belege(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRegistrierkassenRegistrierkasseUuidDepKey(
  params: Parameters<typeof client.registrierkassen>[0],
) {
  return ['registrierkassen', '/registrierkassen/{registrierkasseUuid}/dep', params] as const
}

export function useGetRegistrierkassenRegistrierkasseUuidDep<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registrierkassen>['dep']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrierkassenRegistrierkasseUuidDepKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registrierkassen(params).dep.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistrierkassenRegistrierkasseUuidDep<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registrierkassen>['dep']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrierkassenRegistrierkasseUuidDepKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['dep']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registrierkassen(params).dep.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRegistrierkassenRegistrierkasseUuidMonatsbelegeKey(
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

export function useGetRegistrierkassenRegistrierkasseUuidMonatsbelege<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrierkassenRegistrierkasseUuidMonatsbelegeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .registrierkassen(params)
          .monatsbelege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistrierkassenRegistrierkasseUuidMonatsbelege<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrierkassen>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrierkassenRegistrierkasseUuidMonatsbelegeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registrierkassen>['monatsbelege']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .registrierkassen(params)
          .monatsbelege.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
