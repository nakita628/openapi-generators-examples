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

export function getV1CustomerDisputesQueryKey(
  options?: Parameters<typeof client.v1.customer.disputes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/customer/disputes', keyArgs] as const
}

export function getV1CustomerDisputesQueryOptions(
  options?: Parameters<typeof client.v1.customer.disputes.get>[0],
) {
  return {
    queryKey: getV1CustomerDisputesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.customer.disputes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CustomerDisputes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.customer.disputes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.customer.disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.customer.disputes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.customer.disputes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CustomerDisputesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.customer.disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CustomerDisputesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.customer.disputes.get({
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

export function getV1CustomerDisputesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
) {
  return ['v1', '/v1/customer/disputes/{id}', toValue(params)] as const
}

export function getV1CustomerDisputesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CustomerDisputesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CustomerDisputesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CustomerDisputesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CustomerDisputesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.customer
          .disputes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1CustomerDisputesIdMutationKey() {
  return ['v1', '/v1/customer/disputes/{id}', 'PATCH'] as const
}

export function getPatchV1CustomerDisputesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.customer.disputes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1CustomerDisputesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1CustomerDisputesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.customer.disputes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['patch']>[1]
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
  const mutationDefaults = getPatchV1CustomerDisputesIdMutationOptions<TError, TOnMutateResult>(
    params,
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

export function getPostV1CustomerDisputesIdProvideEvidenceMutationKey() {
  return ['v1', '/v1/customer/disputes/{id}/provide-evidence', 'POST'] as const
}

export function getPostV1CustomerDisputesIdProvideEvidenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerDisputesIdProvideEvidenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        ['provide-evidence'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerDisputesIdProvideEvidence<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']
            >[1]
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
  const mutationDefaults = getPostV1CustomerDisputesIdProvideEvidenceMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CustomerDisputesIdAppealMutationKey() {
  return ['v1', '/v1/customer/disputes/{id}/appeal', 'POST'] as const
}

export function getPostV1CustomerDisputesIdAppealMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerDisputesIdAppealMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        .appeal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerDisputesIdAppeal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['appeal']['post']
            >[1]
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
  const mutationDefaults = getPostV1CustomerDisputesIdAppealMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CustomerDisputesIdAcceptClaimMutationKey() {
  return ['v1', '/v1/customer/disputes/{id}/accept-claim', 'POST'] as const
}

export function getPostV1CustomerDisputesIdAcceptClaimMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerDisputesIdAcceptClaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        ['accept-claim'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerDisputesIdAcceptClaim<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']
            >[1]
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
  const mutationDefaults = getPostV1CustomerDisputesIdAcceptClaimMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CustomerDisputesIdAdjudicateMutationKey() {
  return ['v1', '/v1/customer/disputes/{id}/adjudicate', 'POST'] as const
}

export function getPostV1CustomerDisputesIdAdjudicateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerDisputesIdAdjudicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        .adjudicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerDisputesIdAdjudicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']
            >[1]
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
  const mutationDefaults = getPostV1CustomerDisputesIdAdjudicateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CustomerDisputesIdRequireEvidenceMutationKey() {
  return ['v1', '/v1/customer/disputes/{id}/require-evidence', 'POST'] as const
}

export function getPostV1CustomerDisputesIdRequireEvidenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerDisputesIdRequireEvidenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        ['require-evidence'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerDisputesIdRequireEvidence<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']
            >[1]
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
  const mutationDefaults = getPostV1CustomerDisputesIdRequireEvidenceMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CustomerDisputesIdEscalateMutationKey() {
  return ['v1', '/v1/customer/disputes/{id}/escalate', 'POST'] as const
}

export function getPostV1CustomerDisputesIdEscalateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerDisputesIdEscalateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        .escalate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerDisputesIdEscalate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['escalate']['post']
            >[1]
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
  const mutationDefaults = getPostV1CustomerDisputesIdEscalateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CustomerDisputesIdSendMessageMutationKey() {
  return ['v1', '/v1/customer/disputes/{id}/send-message', 'POST'] as const
}

export function getPostV1CustomerDisputesIdSendMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['send-message']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['send-message']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.customer.disputes>['send-message']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.customer.disputes>['send-message']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerDisputesIdSendMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        ['send-message'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerDisputesIdSendMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['send-message']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.customer.disputes>['send-message']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['send-message']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['send-message']['post']
            >[1]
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
  const mutationDefaults = getPostV1CustomerDisputesIdSendMessageMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CustomerDisputesIdMakeOfferMutationKey() {
  return ['v1', '/v1/customer/disputes/{id}/make-offer', 'POST'] as const
}

export function getPostV1CustomerDisputesIdMakeOfferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerDisputesIdMakeOfferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        ['make-offer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerDisputesIdMakeOffer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']
            >[1]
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
  const mutationDefaults = getPostV1CustomerDisputesIdMakeOfferMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CustomerDisputesIdAcceptOfferMutationKey() {
  return ['v1', '/v1/customer/disputes/{id}/accept-offer', 'POST'] as const
}

export function getPostV1CustomerDisputesIdAcceptOfferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerDisputesIdAcceptOfferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        ['accept-offer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerDisputesIdAcceptOffer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']
            >[1]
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
  const mutationDefaults = getPostV1CustomerDisputesIdAcceptOfferMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CustomerDisputesIdDenyOfferMutationKey() {
  return ['v1', '/v1/customer/disputes/{id}/deny-offer', 'POST'] as const
}

export function getPostV1CustomerDisputesIdDenyOfferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerDisputesIdDenyOfferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        ['deny-offer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerDisputesIdDenyOffer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']
            >[1]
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
  const mutationDefaults = getPostV1CustomerDisputesIdDenyOfferMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CustomerDisputesIdAcknowledgeReturnItemMutationKey() {
  return ['v1', '/v1/customer/disputes/{id}/acknowledge-return-item', 'POST'] as const
}

export function getPostV1CustomerDisputesIdAcknowledgeReturnItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerDisputesIdAcknowledgeReturnItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        ['acknowledge-return-item'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerDisputesIdAcknowledgeReturnItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
            >[1]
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
  const mutationDefaults = getPostV1CustomerDisputesIdAcknowledgeReturnItemMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CustomerDisputesIdProvideSupportingInfoMutationKey() {
  return ['v1', '/v1/customer/disputes/{id}/provide-supporting-info', 'POST'] as const
}

export function getPostV1CustomerDisputesIdProvideSupportingInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerDisputesIdProvideSupportingInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customer
        .disputes(toValue(params))
        ['provide-supporting-info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerDisputesIdProvideSupportingInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customer.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
            >[1]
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
  const mutationDefaults = getPostV1CustomerDisputesIdProvideSupportingInfoMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
