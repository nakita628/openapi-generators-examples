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

export function useV1VerificationResult<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.verification.result.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.verification.result.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.verification.result.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VerificationResultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.verification.result.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1VerificationResultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1VerificationResult<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.verification.result.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.verification.result.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.verification.result.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VerificationResultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.verification.result.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1VerificationResultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostV1VerificationSend<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.verification.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1VerificationSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
