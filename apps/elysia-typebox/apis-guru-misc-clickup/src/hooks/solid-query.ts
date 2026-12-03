import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createQuestions<
  TData = Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getQuestionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.questions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQuestionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostQuestions<
  TError = Exclude<Awaited<ReturnType<typeof client.questions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.questions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.questions.post>[0]
            options?: Parameters<typeof client.questions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuestionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
