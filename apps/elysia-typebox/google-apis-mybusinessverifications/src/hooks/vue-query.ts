import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1VerificationTokensGenerateMutationKey() {
  return ['v1', '/v1/verificationTokens:generate', 'POST'] as const
}

export function getPostV1VerificationTokensGenerateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['verificationTokens:generate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['verificationTokens:generate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['verificationTokens:generate']['post']>[0]
      options?: Parameters<(typeof client.v1)['verificationTokens:generate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1VerificationTokensGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['verificationTokens:generate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1VerificationTokensGenerate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['verificationTokens:generate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['verificationTokens:generate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['verificationTokens:generate']['post']>[0]
            options?: Parameters<(typeof client.v1)['verificationTokens:generate']['post']>[1]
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
  const mutationDefaults = getPostV1VerificationTokensGenerateMutationOptions<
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

export function getV1NameVoiceOfMerchantStateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
) {
  return ['v1', '/v1/{name}/VoiceOfMerchantState', toValue(params)] as const
}

export function getV1NameVoiceOfMerchantStateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['VoiceOfMerchantState']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NameVoiceOfMerchantStateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .VoiceOfMerchantState.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1NameVoiceOfMerchantState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['VoiceOfMerchantState']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['VoiceOfMerchantState']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['VoiceOfMerchantState']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['VoiceOfMerchantState']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NameVoiceOfMerchantStateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['VoiceOfMerchantState']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NameVoiceOfMerchantStateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .VoiceOfMerchantState.get({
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

export function getV1ParentVerificationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['verifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/verifications', toValue(params), keyArgs] as const
}

export function getV1ParentVerificationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['verifications']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentVerificationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .verifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentVerifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['verifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['verifications']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['verifications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['verifications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentVerificationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['verifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentVerificationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .verifications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
