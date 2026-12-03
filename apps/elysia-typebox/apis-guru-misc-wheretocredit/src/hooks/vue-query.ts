import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApi10ProgramsQueryOptions(
  options?: Parameters<(typeof client.api)['1.0']['programs']['get']>[0],
) {
  return {
    queryKey: getApi10ProgramsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['1.0'].programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApi10ProgramsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['1.0']['programs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApi10ProgramsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['1.0'].programs.get({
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
