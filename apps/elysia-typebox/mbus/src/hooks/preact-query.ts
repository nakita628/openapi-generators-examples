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

export function getMbusKey() {
  return ['mbus'] as const
}

export function getMbusApiQueryKey() {
  return ['mbus', '/mbus/api'] as const
}

export function getMbusApiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mbus.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.api.get>>['error'], null>,
>(options?: Parameters<typeof client.mbus.api.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mbus.api.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMbusApiQueryKey>
  >({
    queryKey: getMbusApiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mbus.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMbusApi<
  TData = Extract<Awaited<ReturnType<typeof client.mbus.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mbus.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMbusApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mbus.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMbusApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMbusApi<
  TData = Extract<Awaited<ReturnType<typeof client.mbus.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mbus.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMbusApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mbus.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMbusApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMbusHatQueryKey() {
  return ['mbus', '/mbus/hat'] as const
}

export function getMbusHatQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mbus.hat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.hat.get>>['error'], null>,
>(options?: Parameters<typeof client.mbus.hat.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mbus.hat.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMbusHatQueryKey>
  >({
    queryKey: getMbusHatQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mbus.hat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMbusHat<
  TData = Extract<Awaited<ReturnType<typeof client.mbus.hat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.hat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mbus.hat.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMbusHatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mbus.hat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMbusHatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMbusHat<
  TData = Extract<Awaited<ReturnType<typeof client.mbus.hat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.hat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mbus.hat.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMbusHatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mbus.hat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMbusHatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMbusHatOnMutationKey() {
  return ['mbus', '/mbus/hat/on', 'POST'] as const
}

export function getPostMbusHatOnMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.hat.on.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mbus.hat.on.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.mbus.hat.on.post>[0]
      options?: Parameters<typeof client.mbus.hat.on.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMbusHatOnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mbus.hat.on.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMbusHatOn<
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.hat.on.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mbus.hat.on.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.mbus.hat.on.post>[0]
          options?: Parameters<typeof client.mbus.hat.on.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMbusHatOnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMbusHatOffMutationKey() {
  return ['mbus', '/mbus/hat/off', 'POST'] as const
}

export function getPostMbusHatOffMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.hat.off.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mbus.hat.off.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.mbus.hat.off.post>[0]
      options?: Parameters<typeof client.mbus.hat.off.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMbusHatOffMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mbus.hat.off.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMbusHatOff<
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.hat.off.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mbus.hat.off.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.mbus.hat.off.post>[0]
          options?: Parameters<typeof client.mbus.hat.off.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMbusHatOffMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMbusScanDeviceBaudrateMutationKey() {
  return ['mbus', '/mbus/scan/{device}/{baudrate}', 'POST'] as const
}

export function getPostMbusScanDeviceBaudrateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mbus.scan>[0],
  params2: Parameters<ReturnType<typeof client.mbus.scan>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMbusScanDeviceBaudrateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mbus.scan(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMbusScanDeviceBaudrate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mbus.scan>[0],
  params2: Parameters<ReturnType<typeof client.mbus.scan>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMbusScanDeviceBaudrateMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostMbusGetDeviceBaudrateAddressMutationKey() {
  return ['mbus', '/mbus/get/{device}/{baudrate}/{address}', 'POST'] as const
}

export function getPostMbusGetDeviceBaudrateAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mbus.get>[0],
  params2: Parameters<ReturnType<typeof client.mbus.get>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.mbus.get>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMbusGetDeviceBaudrateAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mbus.get(params)(params2)(params3).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMbusGetDeviceBaudrateAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mbus.get>[0],
  params2: Parameters<ReturnType<typeof client.mbus.get>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.mbus.get>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']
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
  const mutationDefaults = getPostMbusGetDeviceBaudrateAddressMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMbusGetMultiDeviceBaudrateAddressMaxframesMutationKey() {
  return ['mbus', '/mbus/getMulti/{device}/{baudrate}/{address}/{maxframes}', 'POST'] as const
}

export function getPostMbusGetMultiDeviceBaudrateAddressMaxframesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mbus.getMulti>[0],
  params2: Parameters<ReturnType<typeof client.mbus.getMulti>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.mbus.getMulti>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMbusGetMultiDeviceBaudrateAddressMaxframesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mbus
        .getMulti(params)(params2)(params3)(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMbusGetMultiDeviceBaudrateAddressMaxframes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mbus.getMulti>[0],
  params2: Parameters<ReturnType<typeof client.mbus.getMulti>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.mbus.getMulti>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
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
  const mutationDefaults = getPostMbusGetMultiDeviceBaudrateAddressMaxframesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
