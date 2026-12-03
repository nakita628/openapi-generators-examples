import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getQuestionsKey() {
  return ['questions'] as const
}

export function getQuestionsQueryKey() {
  return ['questions', '/questions'] as const
}

export function getQuestionsQueryOptions(options?: Parameters<typeof client.questions.get>[0]) {
  return {
    queryKey: getQuestionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.questions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuestions<
  TData = Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
          ReturnType<typeof getQuestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.questions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuestionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.questions.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.questions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.questions.post>[0]
            options?: Parameters<typeof client.questions.post>[1]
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
