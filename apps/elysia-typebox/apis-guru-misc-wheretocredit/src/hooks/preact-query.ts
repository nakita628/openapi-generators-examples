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

export function getApiKey() {
  return ['api'] as const
}

export function getPostApi10CalculateMutationKey() {
  return ['api', '/api/1.0/calculate', 'POST'] as const
}

export function getPostApi10CalculateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1.0']['calculate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1.0']['calculate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1.0']['calculate']['post']>[0]
      options?: Parameters<(typeof client.api)['1.0']['calculate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi10CalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1.0'].calculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi10Calculate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1.0']['calculate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1.0']['calculate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1.0']['calculate']['post']>[0]
          options?: Parameters<(typeof client.api)['1.0']['calculate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi10CalculateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi10ProgramsQueryKey() {
  return ['api', '/api/1.0/programs'] as const
}

export function getApi10ProgramsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['1.0']['programs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi10ProgramsQueryKey>
  >({
    queryKey: getApi10ProgramsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1.0'].programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi10Programs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi10ProgramsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['1.0']['programs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi10ProgramsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi10Programs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi10ProgramsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['1.0']['programs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi10ProgramsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
