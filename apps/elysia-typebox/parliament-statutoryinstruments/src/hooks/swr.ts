import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV1BusinessItemIdKey(
  params: Parameters<typeof client.api.v1.BusinessItem>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.BusinessItem>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/BusinessItem/{id}', params, keyArgs] as const
}

export function useGetApiV1BusinessItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.BusinessItem>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.BusinessItem>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BusinessItemIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.BusinessItem(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BusinessItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.BusinessItem>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.BusinessItem>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BusinessItemIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.BusinessItem(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LayingBodyKey() {
  return ['api', '/api/v1/LayingBody'] as const
}

export function useGetApiV1LayingBody<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.LayingBody.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1LayingBodyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.LayingBody.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LayingBody<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.LayingBody.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1LayingBodyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.LayingBody.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ProcedureKey() {
  return ['api', '/api/v1/Procedure'] as const
}

export function useGetApiV1Procedure<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.Procedure.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ProcedureKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Procedure.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Procedure<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.Procedure.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ProcedureKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Procedure.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ProcedureIdKey(params: Parameters<typeof client.api.v1.Procedure>[0]) {
  return ['api', '/api/v1/Procedure/{id}', params] as const
}

export function useGetApiV1ProcedureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Procedure>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Procedure>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProcedureIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Procedure(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProcedureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Procedure>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Procedure>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProcedureIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Procedure(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ProposedNegativeStatutoryInstrumentKey(
  options?: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/ProposedNegativeStatutoryInstrument', keyArgs] as const
}

export function useGetApiV1ProposedNegativeStatutoryInstrument<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProposedNegativeStatutoryInstrumentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.ProposedNegativeStatutoryInstrument.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProposedNegativeStatutoryInstrument<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProposedNegativeStatutoryInstrumentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.ProposedNegativeStatutoryInstrument.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ProposedNegativeStatutoryInstrumentIdKey(
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
) {
  return ['api', '/api/v1/ProposedNegativeStatutoryInstrument/{id}', params] as const
}

export function useGetApiV1ProposedNegativeStatutoryInstrumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProposedNegativeStatutoryInstrumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .ProposedNegativeStatutoryInstrument(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProposedNegativeStatutoryInstrumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProposedNegativeStatutoryInstrumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .ProposedNegativeStatutoryInstrument(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsKey(
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
) {
  return ['api', '/api/v1/ProposedNegativeStatutoryInstrument/{id}/BusinessItems', params] as const
}

export function useGetApiV1ProposedNegativeStatutoryInstrumentIdBusinessItems<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['BusinessItems']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.ProposedNegativeStatutoryInstrument
            >['BusinessItems']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['BusinessItems']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.ProposedNegativeStatutoryInstrument
            >['BusinessItems']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .ProposedNegativeStatutoryInstrument(params)
          .BusinessItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProposedNegativeStatutoryInstrumentIdBusinessItems<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['BusinessItems']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.ProposedNegativeStatutoryInstrument
            >['BusinessItems']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['BusinessItems']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.ProposedNegativeStatutoryInstrument
            >['BusinessItems']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .ProposedNegativeStatutoryInstrument(params)
          .BusinessItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1StatutoryInstrumentKey(
  options?: Parameters<typeof client.api.v1.StatutoryInstrument.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/StatutoryInstrument', keyArgs] as const
}

export function useGetApiV1StatutoryInstrument<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.StatutoryInstrument.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatutoryInstrumentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.StatutoryInstrument.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1StatutoryInstrument<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.StatutoryInstrument.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatutoryInstrumentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.StatutoryInstrument.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1StatutoryInstrumentIdKey(
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
) {
  return ['api', '/api/v1/StatutoryInstrument/{id}', params] as const
}

export function useGetApiV1StatutoryInstrumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatutoryInstrumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.StatutoryInstrument(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1StatutoryInstrumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatutoryInstrumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.StatutoryInstrument(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1StatutoryInstrumentIdBusinessItemsKey(
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
) {
  return ['api', '/api/v1/StatutoryInstrument/{id}/BusinessItems', params] as const
}

export function useGetApiV1StatutoryInstrumentIdBusinessItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatutoryInstrumentIdBusinessItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .StatutoryInstrument(params)
          .BusinessItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1StatutoryInstrumentIdBusinessItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatutoryInstrumentIdBusinessItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .StatutoryInstrument(params)
          .BusinessItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
