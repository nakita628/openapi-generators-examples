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

export function getEthKey() {
  return ['eth'] as const
}

export function getEthV1KeystoresQueryKey() {
  return ['eth', '/eth/v1/keystores'] as const
}

export function getEthV1KeystoresQueryOptions(
  options?: Parameters<typeof client.eth.v1.keystores.get>[0],
) {
  return {
    queryKey: getEthV1KeystoresQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.keystores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEthV1Keystores<
  TData = Extract<Awaited<ReturnType<typeof client.eth.v1.keystores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.keystores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.eth.v1.keystores.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.eth.v1.keystores.get>>, { error: null }>['data'],
          ReturnType<typeof getEthV1KeystoresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.keystores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1KeystoresQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.keystores.get({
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

export function getPostEthV1KeystoresMutationKey() {
  return ['eth', '/eth/v1/keystores', 'POST'] as const
}

export function getPostEthV1KeystoresMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.keystores.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.keystores.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.keystores.post>[0]
      options?: Parameters<typeof client.eth.v1.keystores.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1KeystoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.keystores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1Keystores<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.keystores.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.keystores.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.eth.v1.keystores.post>[0]
            options?: Parameters<typeof client.eth.v1.keystores.post>[1]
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
  const mutationDefaults = getPostEthV1KeystoresMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteEthV1KeystoresMutationKey() {
  return ['eth', '/eth/v1/keystores', 'DELETE'] as const
}

export function getDeleteEthV1KeystoresMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.keystores.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.keystores.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.keystores.delete>[0]
      options?: Parameters<typeof client.eth.v1.keystores.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEthV1KeystoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.keystores.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEthV1Keystores<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.keystores.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.keystores.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.eth.v1.keystores.delete>[0]
            options?: Parameters<typeof client.eth.v1.keystores.delete>[1]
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
  const mutationDefaults = getDeleteEthV1KeystoresMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEthV1RemotekeysQueryKey() {
  return ['eth', '/eth/v1/remotekeys'] as const
}

export function getEthV1RemotekeysQueryOptions(
  options?: Parameters<typeof client.eth.v1.remotekeys.get>[0],
) {
  return {
    queryKey: getEthV1RemotekeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.remotekeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEthV1Remotekeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.remotekeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.remotekeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.remotekeys.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.remotekeys.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1RemotekeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.remotekeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1RemotekeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.remotekeys.get({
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

export function getPostEthV1RemotekeysMutationKey() {
  return ['eth', '/eth/v1/remotekeys', 'POST'] as const
}

export function getPostEthV1RemotekeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.remotekeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.remotekeys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.remotekeys.post>[0]
      options?: Parameters<typeof client.eth.v1.remotekeys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1RemotekeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.remotekeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1Remotekeys<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.remotekeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.remotekeys.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.eth.v1.remotekeys.post>[0]
            options?: Parameters<typeof client.eth.v1.remotekeys.post>[1]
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
  const mutationDefaults = getPostEthV1RemotekeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteEthV1RemotekeysMutationKey() {
  return ['eth', '/eth/v1/remotekeys', 'DELETE'] as const
}

export function getDeleteEthV1RemotekeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.remotekeys.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.remotekeys.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.remotekeys.delete>[0]
      options?: Parameters<typeof client.eth.v1.remotekeys.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEthV1RemotekeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.remotekeys.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEthV1Remotekeys<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.remotekeys.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.remotekeys.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.eth.v1.remotekeys.delete>[0]
            options?: Parameters<typeof client.eth.v1.remotekeys.delete>[1]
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
  const mutationDefaults = getDeleteEthV1RemotekeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEthV1ValidatorPubkeyBuilderConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
) {
  return ['eth', '/eth/v1/validator/{pubkey}/builder_config', toValue(params)] as const
}

export function getEthV1ValidatorPubkeyBuilderConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1ValidatorPubkeyBuilderConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1
        .validator(toValue(params))
        .builder_config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEthV1ValidatorPubkeyBuilderConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1ValidatorPubkeyBuilderConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEthV1ValidatorPubkeyBuilderConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1
          .validator(toValue(params))
          .builder_config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostEthV1ValidatorPubkeyBuilderConfigMutationKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/builder_config', 'POST'] as const
}

export function getPostEthV1ValidatorPubkeyBuilderConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eth.v1.validator>['builder_config']['post']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.validator>['builder_config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorPubkeyBuilderConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1
        .validator(toValue(params))
        .builder_config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorPubkeyBuilderConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.eth.v1.validator>['builder_config']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['builder_config']['post']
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
  const mutationDefaults = getPostEthV1ValidatorPubkeyBuilderConfigMutationOptions<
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

export function getDeleteEthV1ValidatorPubkeyBuilderConfigMutationKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/builder_config', 'DELETE'] as const
}

export function getDeleteEthV1ValidatorPubkeyBuilderConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEthV1ValidatorPubkeyBuilderConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1
        .validator(toValue(params))
        .builder_config.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEthV1ValidatorPubkeyBuilderConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']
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
  const mutationDefaults = getDeleteEthV1ValidatorPubkeyBuilderConfigMutationOptions<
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

export function getEthV1ValidatorPubkeyFeerecipientQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
) {
  return ['eth', '/eth/v1/validator/{pubkey}/feerecipient', toValue(params)] as const
}

export function getEthV1ValidatorPubkeyFeerecipientQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1ValidatorPubkeyFeerecipientQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1
        .validator(toValue(params))
        .feerecipient.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEthV1ValidatorPubkeyFeerecipient<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1ValidatorPubkeyFeerecipientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEthV1ValidatorPubkeyFeerecipientQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1
          .validator(toValue(params))
          .feerecipient.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostEthV1ValidatorPubkeyFeerecipientMutationKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/feerecipient', 'POST'] as const
}

export function getPostEthV1ValidatorPubkeyFeerecipientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorPubkeyFeerecipientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1
        .validator(toValue(params))
        .feerecipient.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorPubkeyFeerecipient<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']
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
  const mutationDefaults = getPostEthV1ValidatorPubkeyFeerecipientMutationOptions<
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

export function getDeleteEthV1ValidatorPubkeyFeerecipientMutationKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/feerecipient', 'DELETE'] as const
}

export function getDeleteEthV1ValidatorPubkeyFeerecipientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEthV1ValidatorPubkeyFeerecipientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1
        .validator(toValue(params))
        .feerecipient.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEthV1ValidatorPubkeyFeerecipient<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']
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
  const mutationDefaults = getDeleteEthV1ValidatorPubkeyFeerecipientMutationOptions<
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

export function getEthV1ValidatorPubkeyGasLimitQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
) {
  return ['eth', '/eth/v1/validator/{pubkey}/gas_limit', toValue(params)] as const
}

export function getEthV1ValidatorPubkeyGasLimitQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1ValidatorPubkeyGasLimitQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1
        .validator(toValue(params))
        .gas_limit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEthV1ValidatorPubkeyGasLimit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1ValidatorPubkeyGasLimitQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEthV1ValidatorPubkeyGasLimitQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1
          .validator(toValue(params))
          .gas_limit.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostEthV1ValidatorPubkeyGasLimitMutationKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/gas_limit', 'POST'] as const
}

export function getPostEthV1ValidatorPubkeyGasLimitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorPubkeyGasLimitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1
        .validator(toValue(params))
        .gas_limit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorPubkeyGasLimit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>[1]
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
  const mutationDefaults = getPostEthV1ValidatorPubkeyGasLimitMutationOptions<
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

export function getDeleteEthV1ValidatorPubkeyGasLimitMutationKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/gas_limit', 'DELETE'] as const
}

export function getDeleteEthV1ValidatorPubkeyGasLimitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEthV1ValidatorPubkeyGasLimitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1
        .validator(toValue(params))
        .gas_limit.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEthV1ValidatorPubkeyGasLimit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']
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
  const mutationDefaults = getDeleteEthV1ValidatorPubkeyGasLimitMutationOptions<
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

export function getEthV1ValidatorPubkeyGraffitiQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
) {
  return ['eth', '/eth/v1/validator/{pubkey}/graffiti', toValue(params)] as const
}

export function getEthV1ValidatorPubkeyGraffitiQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1ValidatorPubkeyGraffitiQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1
        .validator(toValue(params))
        .graffiti.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEthV1ValidatorPubkeyGraffiti<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1ValidatorPubkeyGraffitiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEthV1ValidatorPubkeyGraffitiQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1
          .validator(toValue(params))
          .graffiti.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostEthV1ValidatorPubkeyGraffitiMutationKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/graffiti', 'POST'] as const
}

export function getPostEthV1ValidatorPubkeyGraffitiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorPubkeyGraffitiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1
        .validator(toValue(params))
        .graffiti.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorPubkeyGraffiti<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>[0]
            options?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>[1]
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
  const mutationDefaults = getPostEthV1ValidatorPubkeyGraffitiMutationOptions<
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

export function getDeleteEthV1ValidatorPubkeyGraffitiMutationKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/graffiti', 'DELETE'] as const
}

export function getDeleteEthV1ValidatorPubkeyGraffitiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEthV1ValidatorPubkeyGraffitiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1
        .validator(toValue(params))
        .graffiti.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEthV1ValidatorPubkeyGraffiti<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']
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
  const mutationDefaults = getDeleteEthV1ValidatorPubkeyGraffitiMutationOptions<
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

export function getPostEthV1ValidatorPubkeyVoluntaryExitMutationKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/voluntary_exit', 'POST'] as const
}

export function getPostEthV1ValidatorPubkeyVoluntaryExitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorPubkeyVoluntaryExitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1
        .validator(toValue(params))
        .voluntary_exit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorPubkeyVoluntaryExit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']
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
  const mutationDefaults = getPostEthV1ValidatorPubkeyVoluntaryExitMutationOptions<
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
