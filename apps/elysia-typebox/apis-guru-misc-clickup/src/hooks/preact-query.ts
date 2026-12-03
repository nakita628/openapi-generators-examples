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

export function getQuestionsKey() {
  return ['questions'] as const
}

export function getQuestionsQueryKey() {
  return ['questions', '/questions'] as const
}

export function getQuestionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.get>>['error'], null>,
>(options?: Parameters<typeof client.questions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuestionsQueryKey>
  >({
    queryKey: getQuestionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.questions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuestions<
  TData = Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.questions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQuestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuestions<
  TData = Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.questions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQuestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostQuestionsMutationKey() {
  return ['questions', '/questions', 'POST'] as const
}

export function getPostQuestionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.questions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.questions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.questions.post>[0]
      options?: Parameters<typeof client.questions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuestionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.questions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuestions<
  TError = Exclude<Awaited<ReturnType<typeof client.questions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.questions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.questions.post>[0]
          options?: Parameters<typeof client.questions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuestionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
