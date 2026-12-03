import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1VerificationResultQueryKey(
  options: Parameters<typeof client.v1.verification.result.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/verification/result', keyArgs] as const
}

export function getV1VerificationResultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.verification.result.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.verification.result.get>>['error'], null>,
>(options: Parameters<typeof client.v1.verification.result.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.verification.result.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1VerificationResultQueryKey>
  >({
    queryKey: getV1VerificationResultQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.verification.result.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1VerificationResult<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.verification.result.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.verification.result.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.verification.result.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1VerificationResultQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.verification.result.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1VerificationResultQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1VerificationSendMutationKey() {
  return ['v1', '/v1/verification/send', 'POST'] as const
}

export function getPostV1VerificationSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.verification.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.verification.send.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.verification.send.post>[0]
      options: Parameters<typeof client.v1.verification.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1VerificationSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.verification.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1VerificationSend<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.verification.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.verification.send.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.verification.send.post>[0]
            options: Parameters<typeof client.v1.verification.send.post>[1]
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
    const mutationDefaults = getPostV1VerificationSendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
