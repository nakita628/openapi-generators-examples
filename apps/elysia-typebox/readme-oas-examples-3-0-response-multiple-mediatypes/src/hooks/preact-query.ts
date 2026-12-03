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

export function getMultipleTypesMultipleExamplesKey() {
  return ['multiple-types-multiple-examples'] as const
}

export function getMultipleTypesSingleExampleKey() {
  return ['multiple-types-single-example'] as const
}

export function getSingleTypeMultipleExamplesKey() {
  return ['single-type-multiple-examples'] as const
}

export function getSingleTypeSingleExampleKey() {
  return ['single-type-single-example'] as const
}

export function getPostMultipleTypesMultipleExamplesMutationKey() {
  return ['multiple-types-multiple-examples', '/multiple-types-multiple-examples', 'POST'] as const
}

export function getPostMultipleTypesMultipleExamplesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['multiple-types-multiple-examples']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['multiple-types-multiple-examples']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['multiple-types-multiple-examples']['post']>[0]
      options?: Parameters<(typeof client)['multiple-types-multiple-examples']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMultipleTypesMultipleExamplesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['multiple-types-multiple-examples'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMultipleTypesMultipleExamples<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['multiple-types-multiple-examples']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['multiple-types-multiple-examples']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['multiple-types-multiple-examples']['post']>[0]
          options?: Parameters<(typeof client)['multiple-types-multiple-examples']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMultipleTypesMultipleExamplesMutationOptions<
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

export function getPostMultipleTypesSingleExampleMutationKey() {
  return ['multiple-types-single-example', '/multiple-types-single-example', 'POST'] as const
}

export function getPostMultipleTypesSingleExampleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['multiple-types-single-example']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['multiple-types-single-example']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['multiple-types-single-example']['post']>[0]
      options?: Parameters<(typeof client)['multiple-types-single-example']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMultipleTypesSingleExampleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['multiple-types-single-example'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMultipleTypesSingleExample<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['multiple-types-single-example']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['multiple-types-single-example']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['multiple-types-single-example']['post']>[0]
          options?: Parameters<(typeof client)['multiple-types-single-example']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMultipleTypesSingleExampleMutationOptions<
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

export function getSingleTypeMultipleExamplesQueryKey() {
  return ['single-type-multiple-examples', '/single-type-multiple-examples'] as const
}

export function getSingleTypeMultipleExamplesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['single-type-multiple-examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['single-type-multiple-examples']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['single-type-multiple-examples']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['single-type-multiple-examples']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSingleTypeMultipleExamplesQueryKey>
  >({
    queryKey: getSingleTypeMultipleExamplesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['single-type-multiple-examples'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSingleTypeMultipleExamples<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['single-type-multiple-examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['single-type-multiple-examples']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['single-type-multiple-examples']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSingleTypeMultipleExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['single-type-multiple-examples']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSingleTypeMultipleExamplesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSingleTypeMultipleExamples<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['single-type-multiple-examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['single-type-multiple-examples']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['single-type-multiple-examples']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSingleTypeMultipleExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['single-type-multiple-examples']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSingleTypeMultipleExamplesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSingleTypeSingleExampleQueryKey() {
  return ['single-type-single-example', '/single-type-single-example'] as const
}

export function getSingleTypeSingleExampleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['single-type-single-example']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['single-type-single-example']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['single-type-single-example']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['single-type-single-example']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSingleTypeSingleExampleQueryKey>
  >({
    queryKey: getSingleTypeSingleExampleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['single-type-single-example'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSingleTypeSingleExample<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['single-type-single-example']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['single-type-single-example']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['single-type-single-example']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSingleTypeSingleExampleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['single-type-single-example']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSingleTypeSingleExampleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSingleTypeSingleExample<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['single-type-single-example']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['single-type-single-example']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['single-type-single-example']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSingleTypeSingleExampleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['single-type-single-example']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSingleTypeSingleExampleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
