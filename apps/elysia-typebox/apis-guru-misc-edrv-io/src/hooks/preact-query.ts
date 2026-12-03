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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1ChargestationsQueryKey(
  options?: Parameters<typeof client.v1.chargestations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/chargestations', keyArgs] as const
}

export function getV1ChargestationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.chargestations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chargestations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.chargestations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.chargestations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ChargestationsQueryKey>
  >({
    queryKey: getV1ChargestationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.chargestations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Chargestations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.chargestations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chargestations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.chargestations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ChargestationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.chargestations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ChargestationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Chargestations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.chargestations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chargestations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.chargestations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ChargestationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.chargestations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ChargestationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ChargestationsMutationKey() {
  return ['v1', '/v1/chargestations', 'POST'] as const
}

export function getPostV1ChargestationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chargestations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.chargestations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.chargestations.post>[0]
      options?: Parameters<typeof client.v1.chargestations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ChargestationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.chargestations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Chargestations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chargestations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.chargestations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.chargestations.post>[0]
          options?: Parameters<typeof client.v1.chargestations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ChargestationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ChargestationsIdQueryKey(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: Parameters<ReturnType<typeof client.v1.chargestations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/chargestations/{id}', params, keyArgs] as const
}

export function getV1ChargestationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: Parameters<ReturnType<typeof client.v1.chargestations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ChargestationsIdQueryKey>
  >({
    queryKey: getV1ChargestationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .chargestations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ChargestationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ChargestationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.chargestations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ChargestationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ChargestationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ChargestationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.chargestations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ChargestationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1ChargestationsIdMutationKey() {
  return ['v1', '/v1/chargestations/{id}', 'DELETE'] as const
}

export function getDeleteV1ChargestationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.chargestations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.chargestations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.chargestations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ChargestationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.chargestations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ChargestationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.chargestations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.chargestations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ChargestationsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1ChargestationsIdMutationKey() {
  return ['v1', '/v1/chargestations/{id}', 'PATCH'] as const
}

export function getPatchV1ChargestationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.chargestations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.chargestations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.chargestations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ChargestationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.chargestations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ChargestationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.chargestations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.chargestations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1ChargestationsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ChargestationsIdConnectorsQueryKey(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: Parameters<ReturnType<typeof client.v1.chargestations>['connectors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/chargestations/{id}/connectors', params, keyArgs] as const
}

export function getV1ChargestationsIdConnectorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: Parameters<ReturnType<typeof client.v1.chargestations>['connectors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ChargestationsIdConnectorsQueryKey>
  >({
    queryKey: getV1ChargestationsIdConnectorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .chargestations(params)
        .connectors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ChargestationsIdConnectors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ChargestationsIdConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.chargestations>['connectors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ChargestationsIdConnectorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ChargestationsIdConnectors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ChargestationsIdConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.chargestations>['connectors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ChargestationsIdConnectorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CommandsQueryKey(options?: Parameters<typeof client.v1.commands.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/commands', keyArgs] as const
}

export function getV1CommandsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.commands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.commands.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.commands.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CommandsQueryKey>
  >({
    queryKey: getV1CommandsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.commands.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Commands<
  TData = Extract<Awaited<ReturnType<typeof client.v1.commands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.commands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CommandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.commands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CommandsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Commands<
  TData = Extract<Awaited<ReturnType<typeof client.v1.commands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.commands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CommandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.commands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CommandsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1CommandsCancelreservationMutationKey() {
  return ['v1', '/v1/commands/cancelreservation', 'POST'] as const
}

export function getPostV1CommandsCancelreservationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.cancelreservation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.cancelreservation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.commands.cancelreservation.post>[0]
      options?: Parameters<typeof client.v1.commands.cancelreservation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CommandsCancelreservationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.commands.cancelreservation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CommandsCancelreservation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.cancelreservation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.commands.cancelreservation.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.commands.cancelreservation.post>[0]
          options?: Parameters<typeof client.v1.commands.cancelreservation.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CommandsCancelreservationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CommandsChargingscheduleMutationKey() {
  return ['v1', '/v1/commands/chargingschedule', 'POST'] as const
}

export function getPostV1CommandsChargingscheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.chargingschedule.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.chargingschedule.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.commands.chargingschedule.post>[0]
      options?: Parameters<typeof client.v1.commands.chargingschedule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CommandsChargingscheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.commands.chargingschedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CommandsChargingschedule<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.chargingschedule.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.commands.chargingschedule.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.commands.chargingschedule.post>[0]
          options?: Parameters<typeof client.v1.commands.chargingschedule.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CommandsChargingscheduleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1CommandsChargingscheduleMutationKey() {
  return ['v1', '/v1/commands/chargingschedule', 'DELETE'] as const
}

export function getDeleteV1CommandsChargingscheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.chargingschedule.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.chargingschedule.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.commands.chargingschedule.delete>[0]
      options?: Parameters<typeof client.v1.commands.chargingschedule.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CommandsChargingscheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.commands.chargingschedule.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CommandsChargingschedule<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.chargingschedule.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.commands.chargingschedule.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.commands.chargingschedule.delete>[0]
          options?: Parameters<typeof client.v1.commands.chargingschedule.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1CommandsChargingscheduleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CommandsRemotestartMutationKey() {
  return ['v1', '/v1/commands/remotestart', 'POST'] as const
}

export function getPostV1CommandsRemotestartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.remotestart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.remotestart.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.commands.remotestart.post>[0]
      options?: Parameters<typeof client.v1.commands.remotestart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CommandsRemotestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.commands.remotestart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CommandsRemotestart<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.remotestart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.commands.remotestart.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.commands.remotestart.post>[0]
          options?: Parameters<typeof client.v1.commands.remotestart.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CommandsRemotestartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CommandsRemotestopMutationKey() {
  return ['v1', '/v1/commands/remotestop', 'POST'] as const
}

export function getPostV1CommandsRemotestopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.remotestop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.remotestop.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.commands.remotestop.post>[0]
      options?: Parameters<typeof client.v1.commands.remotestop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CommandsRemotestopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.commands.remotestop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CommandsRemotestop<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.remotestop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.commands.remotestop.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.commands.remotestop.post>[0]
          options?: Parameters<typeof client.v1.commands.remotestop.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CommandsRemotestopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CommandsReserveMutationKey() {
  return ['v1', '/v1/commands/reserve', 'POST'] as const
}

export function getPostV1CommandsReserveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.reserve.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.commands.reserve.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.commands.reserve.post>[0]
      options?: Parameters<typeof client.v1.commands.reserve.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CommandsReserveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.commands.reserve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CommandsReserve<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.reserve.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.commands.reserve.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.commands.reserve.post>[0]
          options?: Parameters<typeof client.v1.commands.reserve.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CommandsReserveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CommandsResetMutationKey() {
  return ['v1', '/v1/commands/reset', 'POST'] as const
}

export function getPostV1CommandsResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.commands.reset.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.commands.reset.post>[0]
      options?: Parameters<typeof client.v1.commands.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CommandsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.commands.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CommandsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.commands.reset.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.commands.reset.post>[0]
          options?: Parameters<typeof client.v1.commands.reset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CommandsResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CommandsUnlockconnectorMutationKey() {
  return ['v1', '/v1/commands/unlockconnector', 'POST'] as const
}

export function getPostV1CommandsUnlockconnectorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.unlockconnector.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.unlockconnector.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.commands.unlockconnector.post>[0]
      options?: Parameters<typeof client.v1.commands.unlockconnector.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CommandsUnlockconnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.commands.unlockconnector.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CommandsUnlockconnector<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.unlockconnector.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.commands.unlockconnector.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.commands.unlockconnector.post>[0]
          options?: Parameters<typeof client.v1.commands.unlockconnector.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CommandsUnlockconnectorMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CommandsIdVariablesQueryKey(params: Parameters<typeof client.v1.commands>[0]) {
  return ['v1', '/v1/commands/{id}/variables', params] as const
}

export function getV1CommandsIdVariablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.commands>[0],
  options?: Parameters<ReturnType<typeof client.v1.commands>['variables']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CommandsIdVariablesQueryKey>
  >({
    queryKey: getV1CommandsIdVariablesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .commands(params)
        .variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CommandsIdVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.commands>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CommandsIdVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.commands>['variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CommandsIdVariablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CommandsIdVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.commands>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CommandsIdVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.commands>['variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CommandsIdVariablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1CommandsIdVariablesMutationKey() {
  return ['v1', '/v1/commands/{id}/variables', 'PATCH'] as const
}

export function getPatchV1CommandsIdVariablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.commands>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.commands>['variables']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.commands>['variables']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1CommandsIdVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.commands(params).variables.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1CommandsIdVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.commands>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.commands>['variables']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.commands>['variables']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1CommandsIdVariablesMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConfigurationsQueryKey(
  options?: Parameters<typeof client.v1.configurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/configurations', keyArgs] as const
}

export function getV1ConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.configurations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigurationsQueryKey>
  >({
    queryKey: getV1ConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.configurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Configurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Configurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ConfigurationsMutationKey() {
  return ['v1', '/v1/configurations', 'POST'] as const
}

export function getPostV1ConfigurationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.configurations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.configurations.post>[0]
      options?: Parameters<typeof client.v1.configurations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.configurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Configurations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.configurations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.configurations.post>[0]
          options?: Parameters<typeof client.v1.configurations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConfigurationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConfigurationsIdQueryKey(
  params: Parameters<typeof client.v1.configurations>[0],
) {
  return ['v1', '/v1/configurations/{id}', params] as const
}

export function getV1ConfigurationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: Parameters<ReturnType<typeof client.v1.configurations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigurationsIdQueryKey>
  >({
    queryKey: getV1ConfigurationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .configurations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConfigurationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configurations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ConfigurationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ConfigurationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configurations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ConfigurationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ConnectorsQueryKey(options?: Parameters<typeof client.v1.connectors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors', keyArgs] as const
}

export function getV1ConnectorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.connectors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConnectorsQueryKey>
  >({
    queryKey: getV1ConnectorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.connectors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Connectors<
  TData = Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ConnectorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Connectors<
  TData = Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ConnectorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ConnectorsMutationKey() {
  return ['v1', '/v1/connectors', 'POST'] as const
}

export function getPostV1ConnectorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.connectors.post>[0]
      options?: Parameters<typeof client.v1.connectors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connectors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.connectors.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.connectors.post>[0]
          options?: Parameters<typeof client.v1.connectors.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConnectorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConnectorsIdQueryKey(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<ReturnType<typeof client.v1.connectors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors/{id}', params, keyArgs] as const
}

export function getV1ConnectorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<ReturnType<typeof client.v1.connectors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConnectorsIdQueryKey>
  >({
    queryKey: getV1ConnectorsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .connectors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConnectorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.connectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ConnectorsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ConnectorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.connectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ConnectorsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1ConnectorsIdMutationKey() {
  return ['v1', '/v1/connectors/{id}', 'DELETE'] as const
}

export function getDeleteV1ConnectorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.connectors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ConnectorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connectors(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ConnectorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1ConnectorsIdMutationKey() {
  return ['v1', '/v1/connectors/{id}', 'PATCH'] as const
}

export function getPatchV1ConnectorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.connectors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ConnectorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connectors(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1ConnectorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DriversQueryKey(options?: Parameters<typeof client.v1.drivers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/drivers', keyArgs] as const
}

export function getV1DriversQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.drivers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.drivers.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.drivers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.drivers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DriversQueryKey>
  >({
    queryKey: getV1DriversQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.drivers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Drivers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.drivers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.drivers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.drivers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DriversQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.drivers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DriversQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Drivers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.drivers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.drivers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.drivers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DriversQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.drivers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DriversQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1DriversMutationKey() {
  return ['v1', '/v1/drivers', 'POST'] as const
}

export function getPostV1DriversMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.drivers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.drivers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.drivers.post>[0]
      options?: Parameters<typeof client.v1.drivers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DriversMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.drivers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Drivers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.drivers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.drivers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.drivers.post>[0]
          options?: Parameters<typeof client.v1.drivers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DriversMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DriversIdQueryKey(
  params: Parameters<typeof client.v1.drivers>[0],
  options?: Parameters<ReturnType<typeof client.v1.drivers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/drivers/{id}', params, keyArgs] as const
}

export function getV1DriversIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.drivers>[0],
  options?: Parameters<ReturnType<typeof client.v1.drivers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DriversIdQueryKey>
  >({
    queryKey: getV1DriversIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .drivers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DriversId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.drivers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DriversIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.drivers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DriversIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DriversId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.drivers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DriversIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.drivers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DriversIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1DriversIdMutationKey() {
  return ['v1', '/v1/drivers/{id}', 'DELETE'] as const
}

export function getDeleteV1DriversIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.drivers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.drivers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.drivers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DriversIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.drivers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DriversId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.drivers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.drivers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.drivers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DriversIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1DriversIdMutationKey() {
  return ['v1', '/v1/drivers/{id}', 'PATCH'] as const
}

export function getPatchV1DriversIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.drivers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.drivers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.drivers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DriversIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.drivers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DriversId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.drivers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.drivers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.drivers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1DriversIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1LocationIdQueryKey(
  params: Parameters<typeof client.v1.location>[0],
  options?: Parameters<ReturnType<typeof client.v1.location>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/location/{id}', params, keyArgs] as const
}

export function getV1LocationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.location>[0],
  options?: Parameters<ReturnType<typeof client.v1.location>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocationIdQueryKey>
  >({
    queryKey: getV1LocationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .location(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.location>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.location>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1LocationIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1LocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.location>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.location>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1LocationIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1LocationIdMutationKey() {
  return ['v1', '/v1/location/{id}', 'DELETE'] as const
}

export function getDeleteV1LocationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.location>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.location>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.location>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.location>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1LocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.location(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1LocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.location>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.location>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.location>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.location>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1LocationIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1LocationIdMutationKey() {
  return ['v1', '/v1/location/{id}', 'PATCH'] as const
}

export function getPatchV1LocationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.location>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.location>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.location>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.location>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1LocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.location(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1LocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.location>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.location>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.location>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.location>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1LocationIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1LocationsQueryKey(options?: Parameters<typeof client.v1.locations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/locations', keyArgs] as const
}

export function getV1LocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocationsQueryKey>
  >({
    queryKey: getV1LocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Locations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1LocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Locations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1LocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1LocationsMutationKey() {
  return ['v1', '/v1/locations', 'POST'] as const
}

export function getPostV1LocationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.locations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.locations.post>[0]
      options?: Parameters<typeof client.v1.locations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.locations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.locations.post>[0]
          options?: Parameters<typeof client.v1.locations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1LocationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OrganizationsQueryKey(
  options?: Parameters<typeof client.v1.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations', keyArgs] as const
}

export function getV1OrganizationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsQueryKey>
  >({
    queryKey: getV1OrganizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Organizations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1OrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Organizations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1OrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OrganizationsIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{id}', params, keyArgs] as const
}

export function getV1OrganizationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsIdQueryKey>
  >({
    queryKey: getV1OrganizationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1OrganizationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1OrganizationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV1OrganizationsIdMutationKey() {
  return ['v1', '/v1/organizations/{id}', 'PATCH'] as const
}

export function getPatchV1OrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.organizations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1OrganizationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RealtimeQueryKey() {
  return ['v1', '/v1/realtime'] as const
}

export function getV1RealtimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.realtime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.realtime.get>>['error'], null>,
>(options: Parameters<typeof client.v1.realtime.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.realtime.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1RealtimeQueryKey>
  >({
    queryKey: getV1RealtimeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.realtime.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Realtime<
  TData = Extract<Awaited<ReturnType<typeof client.v1.realtime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.realtime.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.realtime.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1RealtimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.realtime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1RealtimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Realtime<
  TData = Extract<Awaited<ReturnType<typeof client.v1.realtime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.realtime.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.realtime.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1RealtimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.realtime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1RealtimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ReservationsQueryKey(
  options?: Parameters<typeof client.v1.reservations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reservations', keyArgs] as const
}

export function getV1ReservationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reservations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.reservations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ReservationsQueryKey>
  >({
    queryKey: getV1ReservationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.reservations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Reservations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reservations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reservations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ReservationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Reservations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reservations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reservations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ReservationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ReservationsIdQueryKey(
  params: Parameters<typeof client.v1.reservations>[0],
  options?: Parameters<ReturnType<typeof client.v1.reservations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reservations/{id}', params, keyArgs] as const
}

export function getV1ReservationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reservations>[0],
  options?: Parameters<ReturnType<typeof client.v1.reservations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ReservationsIdQueryKey>
  >({
    queryKey: getV1ReservationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .reservations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ReservationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reservations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReservationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.reservations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ReservationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ReservationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reservations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReservationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.reservations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ReservationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV1ReservationsIdMutationKey() {
  return ['v1', '/v1/reservations/{id}', 'PATCH'] as const
}

export function getPatchV1ReservationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.reservations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.reservations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.reservations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ReservationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.reservations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ReservationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.reservations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.reservations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.reservations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1ReservationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TokensQueryKey(options?: Parameters<typeof client.v1.tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokens', keyArgs] as const
}

export function getV1TokensQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.tokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TokensQueryKey>
  >({
    queryKey: getV1TokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Tokens<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Tokens<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1TokensMutationKey() {
  return ['v1', '/v1/tokens', 'POST'] as const
}

export function getPostV1TokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.tokens.post>[0]
      options?: Parameters<typeof client.v1.tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tokens.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.tokens.post>[0]
          options?: Parameters<typeof client.v1.tokens.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TokensIdQueryKey(
  params: Parameters<typeof client.v1.tokens>[0],
  options?: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokens/{id}', params, keyArgs] as const
}

export function getV1TokensIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options?: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TokensIdQueryKey>
  >({
    queryKey: getV1TokensIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .tokens(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TokensIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TokensIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1TokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TokensIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TokensIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1TokensIdMutationKey() {
  return ['v1', '/v1/tokens/{id}', 'DELETE'] as const
}

export function getDeleteV1TokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tokens(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1TokensIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1TokensIdMutationKey() {
  return ['v1', '/v1/tokens/{id}', 'PATCH'] as const
}

export function getPatchV1TokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tokens>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tokens>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1TokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tokens(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1TokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.tokens>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.tokens>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1TokensIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TransactionsQueryKey(
  options?: Parameters<typeof client.v1.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transactions', keyArgs] as const
}

export function getV1TransactionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TransactionsQueryKey>
  >({
    queryKey: getV1TransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Transactions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Transactions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1TransactionsIdQueryKey(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: Parameters<ReturnType<typeof client.v1.transactions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transactions/{id}', params, keyArgs] as const
}

export function getV1TransactionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: Parameters<ReturnType<typeof client.v1.transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TransactionsIdQueryKey>
  >({
    queryKey: getV1TransactionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TransactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TransactionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TransactionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1TransactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TransactionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TransactionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1TransactionsIdCostQueryKey(
  params: Parameters<typeof client.v1.transactions>[0],
) {
  return ['v1', '/v1/transactions/{id}/cost', params] as const
}

export function getV1TransactionsIdCostQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: Parameters<ReturnType<typeof client.v1.transactions>['cost']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TransactionsIdCostQueryKey>
  >({
    queryKey: getV1TransactionsIdCostQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .transactions(params)
        .cost.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TransactionsIdCost<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TransactionsIdCostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.transactions>['cost']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1TransactionsIdCostQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TransactionsIdCost<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TransactionsIdCostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.transactions>['cost']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TransactionsIdCostQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1VehiclesQueryKey(options?: Parameters<typeof client.v1.vehicles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/vehicles', keyArgs] as const
}

export function getV1VehiclesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vehicles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vehicles.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.vehicles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.vehicles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1VehiclesQueryKey>
  >({
    queryKey: getV1VehiclesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.vehicles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Vehicles<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vehicles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vehicles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.vehicles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1VehiclesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vehicles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1VehiclesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Vehicles<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vehicles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vehicles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.vehicles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1VehiclesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vehicles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1VehiclesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1VehiclesIdQueryKey(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.v1.vehicles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/vehicles/{id}', params, keyArgs] as const
}

export function getV1VehiclesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.v1.vehicles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1VehiclesIdQueryKey>
  >({
    queryKey: getV1VehiclesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .vehicles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1VehiclesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VehiclesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1VehiclesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1VehiclesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VehiclesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1VehiclesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1VehiclesIdBatteryQueryKey(params: Parameters<typeof client.v1.vehicles>[0]) {
  return ['v1', '/v1/vehicles/{id}/battery', params] as const
}

export function getV1VehiclesIdBatteryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.v1.vehicles>['battery']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1VehiclesIdBatteryQueryKey>
  >({
    queryKey: getV1VehiclesIdBatteryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .vehicles(params)
        .battery.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1VehiclesIdBattery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VehiclesIdBatteryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['battery']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1VehiclesIdBatteryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1VehiclesIdBattery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VehiclesIdBatteryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['battery']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1VehiclesIdBatteryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1VehiclesIdChargeQueryKey(params: Parameters<typeof client.v1.vehicles>[0]) {
  return ['v1', '/v1/vehicles/{id}/charge', params] as const
}

export function getV1VehiclesIdChargeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1VehiclesIdChargeQueryKey>
  >({
    queryKey: getV1VehiclesIdChargeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .vehicles(params)
        .charge.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1VehiclesIdCharge<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VehiclesIdChargeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1VehiclesIdChargeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1VehiclesIdCharge<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VehiclesIdChargeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1VehiclesIdChargeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1VehiclesIdChargeMutationKey() {
  return ['v1', '/v1/vehicles/{id}/charge', 'POST'] as const
}

export function getPostV1VehiclesIdChargeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.vehicles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1VehiclesIdChargeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.vehicles(params).charge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1VehiclesIdCharge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1VehiclesIdChargeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1VehiclesIdLocationQueryKey(params: Parameters<typeof client.v1.vehicles>[0]) {
  return ['v1', '/v1/vehicles/{id}/location', params] as const
}

export function getV1VehiclesIdLocationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.v1.vehicles>['location']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1VehiclesIdLocationQueryKey>
  >({
    queryKey: getV1VehiclesIdLocationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .vehicles(params)
        .location.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1VehiclesIdLocation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VehiclesIdLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['location']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1VehiclesIdLocationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1VehiclesIdLocation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VehiclesIdLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['location']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1VehiclesIdLocationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1VehiclesIdOdometerQueryKey(params: Parameters<typeof client.v1.vehicles>[0]) {
  return ['v1', '/v1/vehicles/{id}/odometer', params] as const
}

export function getV1VehiclesIdOdometerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.v1.vehicles>['odometer']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1VehiclesIdOdometerQueryKey>
  >({
    queryKey: getV1VehiclesIdOdometerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .vehicles(params)
        .odometer.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1VehiclesIdOdometer<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VehiclesIdOdometerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['odometer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1VehiclesIdOdometerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1VehiclesIdOdometer<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VehiclesIdOdometerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['odometer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1VehiclesIdOdometerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
