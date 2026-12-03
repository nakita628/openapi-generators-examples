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

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV1CertificatesMutationKey() {
  return ['v1', '/v1/certificates', 'POST'] as const
}

export function getPostV1CertificatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.certificates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.certificates.post>[0]
      options?: Parameters<typeof client.v1.certificates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Certificates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.certificates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.certificates.post>[0]
            options?: Parameters<typeof client.v1.certificates.post>[1]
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
  const mutationDefaults = getPostV1CertificatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CertificatesValidateMutationKey() {
  return ['v1', '/v1/certificates/validate', 'POST'] as const
}

export function getPostV1CertificatesValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.certificates.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.certificates.validate.post>[0]
      options?: Parameters<typeof client.v1.certificates.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.certificates.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.certificates.validate.post>[0]
            options?: Parameters<typeof client.v1.certificates.validate.post>[1]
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
  const mutationDefaults = getPostV1CertificatesValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CertificatesCertificateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
) {
  return ['v1', '/v1/certificates/{certificateId}', toValue(params)] as const
}

export function getV1CertificatesCertificateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CertificatesCertificateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CertificatesCertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CertificatesCertificateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CertificatesCertificateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .certificates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CertificatesCertificateIdActionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
) {
  return ['v1', '/v1/certificates/{certificateId}/actions', toValue(params)] as const
}

export function getV1CertificatesCertificateIdActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.certificates>['actions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CertificatesCertificateIdActionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CertificatesCertificateIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CertificatesCertificateIdActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CertificatesCertificateIdActionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .certificates(toValue(params))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CertificatesCertificateIdCallbackQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
) {
  return ['v1', '/v1/certificates/{certificateId}/callback', toValue(params)] as const
}

export function getV1CertificatesCertificateIdCallbackQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CertificatesCertificateIdCallbackQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .callback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CertificatesCertificateIdCallback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CertificatesCertificateIdCallbackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CertificatesCertificateIdCallbackQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .certificates(toValue(params))
          .callback.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1CertificatesCertificateIdCallbackMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/callback', 'PUT'] as const
}

export function getPutV1CertificatesCertificateIdCallbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[0]
      options: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CertificatesCertificateIdCallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .callback.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CertificatesCertificateIdCallback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[0]
            options: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[1]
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
  const mutationDefaults = getPutV1CertificatesCertificateIdCallbackMutationOptions<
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

export function getDeleteV1CertificatesCertificateIdCallbackMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/callback', 'DELETE'] as const
}

export function getDeleteV1CertificatesCertificateIdCallbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CertificatesCertificateIdCallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .callback.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CertificatesCertificateIdCallback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[1]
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
  const mutationDefaults = getDeleteV1CertificatesCertificateIdCallbackMutationOptions<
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

export function getPostV1CertificatesCertificateIdCancelMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/cancel', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[1]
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
  const mutationDefaults = getPostV1CertificatesCertificateIdCancelMutationOptions<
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

export function getV1CertificatesCertificateIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
) {
  return ['v1', '/v1/certificates/{certificateId}/download', toValue(params)] as const
}

export function getV1CertificatesCertificateIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.certificates>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CertificatesCertificateIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CertificatesCertificateIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CertificatesCertificateIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CertificatesCertificateIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .certificates(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CertificatesCertificateIdEmailHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
) {
  return ['v1', '/v1/certificates/{certificateId}/email/history', toValue(params)] as const
}

export function getV1CertificatesCertificateIdEmailHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.certificates>['email']['history']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CertificatesCertificateIdEmailHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .email.history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CertificatesCertificateIdEmailHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CertificatesCertificateIdEmailHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['email']['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CertificatesCertificateIdEmailHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .certificates(toValue(params))
          .email.history.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1CertificatesCertificateIdEmailResendEmailAddressMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/email/resend/{emailAddress}', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdEmailResendEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.certificates>['email']['resend']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdEmailResendEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .email.resend(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdEmailResendEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.certificates>['email']['resend']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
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
  const mutationDefaults = getPostV1CertificatesCertificateIdEmailResendEmailAddressMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CertificatesCertificateIdEmailEmailIdResendMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/email/{emailId}/resend', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdEmailEmailIdResendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.certificates>['email']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdEmailEmailIdResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .email(toValue(params2))
        .resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdEmailEmailIdResend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.certificates>['email']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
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
  const mutationDefaults = getPostV1CertificatesCertificateIdEmailEmailIdResendMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CertificatesCertificateIdEmailEmailIdResendEmailAddressMutationKey() {
  return [
    'v1',
    '/v1/certificates/{certificateId}/email/{emailId}/resend/{emailAddress}',
    'POST',
  ] as const
}

export function getPostV1CertificatesCertificateIdEmailEmailIdResendEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.certificates>['email']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdEmailEmailIdResendEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .email(toValue(params2))
        .resend(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdEmailEmailIdResendEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.certificates>['email']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
              >['post']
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
  const mutationDefaults =
    getPostV1CertificatesCertificateIdEmailEmailIdResendEmailAddressMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CertificatesCertificateIdReissueMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/reissue', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdReissueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['reissue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['reissue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdReissueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .reissue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdReissue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['reissue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['reissue']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[1]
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
  const mutationDefaults = getPostV1CertificatesCertificateIdReissueMutationOptions<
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

export function getPostV1CertificatesCertificateIdRenewMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/renew', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdRenewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['renew']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['renew']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdRenewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .renew.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdRenew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['renew']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['renew']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[1]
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
  const mutationDefaults = getPostV1CertificatesCertificateIdRenewMutationOptions<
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

export function getPostV1CertificatesCertificateIdRevokeMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/revoke', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['revoke']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[1]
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
  const mutationDefaults = getPostV1CertificatesCertificateIdRevokeMutationOptions<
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

export function getV1CertificatesCertificateIdSiteSealQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/certificates/{certificateId}/siteSeal', toValue(params), keyArgs] as const
}

export function getV1CertificatesCertificateIdSiteSealQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CertificatesCertificateIdSiteSealQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .siteSeal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CertificatesCertificateIdSiteSeal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CertificatesCertificateIdSiteSealQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1CertificatesCertificateIdSiteSealQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .certificates(toValue(params))
          .siteSeal.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1CertificatesCertificateIdVerifyDomainControlMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/verifyDomainControl', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdVerifyDomainControlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdVerifyDomainControlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .verifyDomainControl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdVerifyDomainControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']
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
  const mutationDefaults = getPostV1CertificatesCertificateIdVerifyDomainControlMutationOptions<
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

export function getV2CertificatesQueryKey(
  options: Parameters<typeof client.v2.certificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/certificates', keyArgs] as const
}

export function getV2CertificatesQueryOptions(
  options: Parameters<typeof client.v2.certificates.get>[0],
) {
  return {
    queryKey: getV2CertificatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.certificates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Certificates<
  TData = Extract<Awaited<ReturnType<typeof client.v2.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.certificates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.certificates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.certificates.get>>, { error: null }>['data'],
          ReturnType<typeof getV2CertificatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CertificatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.certificates.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CertificatesDownloadQueryKey(
  options: Parameters<typeof client.v2.certificates.download.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/certificates/download', keyArgs] as const
}

export function getV2CertificatesDownloadQueryOptions(
  options: Parameters<typeof client.v2.certificates.download.get>[0],
) {
  return {
    queryKey: getV2CertificatesDownloadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.certificates.download.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CertificatesDownload<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.certificates.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.certificates.download.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.certificates.download.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.certificates.download.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CertificatesDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.certificates.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CertificatesDownloadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.certificates.download.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdCertificatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers>['certificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/{customerId}/certificates', toValue(params), keyArgs] as const
}

export function getV2CustomersCustomerIdCertificatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers>['certificates']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomersCustomerIdCertificatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .certificates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersCustomerIdCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersCustomerIdCertificatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['certificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2CustomersCustomerIdCertificatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .certificates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
) {
  return [
    'v2',
    '/v2/customers/{customerId}/certificates/acme/externalAccountBinding',
    toValue(params),
  ] as const
}

export function getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.customers>['certificates']['acme']['externalAccountBinding']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .certificates.acme.externalAccountBinding.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersCustomerIdCertificatesAcmeExternalAccountBinding<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.customers
        >['certificates']['acme']['externalAccountBinding']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.customers
        >['certificates']['acme']['externalAccountBinding']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v2.customers
                >['certificates']['acme']['externalAccountBinding']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v2.customers
                >['certificates']['acme']['externalAccountBinding']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.v2.customers
      >['certificates']['acme']['externalAccountBinding']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .certificates.acme.externalAccountBinding.get({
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

export function getV2CustomersCustomerIdCertificatesCertificateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0]>,
) {
  return [
    'v2',
    '/v2/customers/{customerId}/certificates/{certificateId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2CustomersCustomerIdCertificatesCertificateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CustomersCustomerIdCertificatesCertificateIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .certificates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersCustomerIdCertificatesCertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersCustomerIdCertificatesCertificateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomersCustomerIdCertificatesCertificateIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .certificates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0]>,
) {
  return [
    'v2',
    '/v2/customers/{customerId}/certificates/{certificateId}/domainVerifications',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .certificates(toValue(params2))
        .domainVerifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersCustomerIdCertificatesCertificateIdDomainVerifications<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['certificates']
        >['domainVerifications']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['certificates']
        >['domainVerifications']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.customers>['certificates']
                >['domainVerifications']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.customers>['certificates']
                >['domainVerifications']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.customers>['certificates']
      >['domainVerifications']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .certificates(toValue(params2))
          .domainVerifications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
    >[0]
  >,
) {
  return [
    'v2',
    '/v2/customers/{customerId}/certificates/{certificateId}/domainVerifications/{domain}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .certificates(toValue(params2))
        .domainVerifications(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomain<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.customers>['certificates']
                  >['domainVerifications']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.customers>['certificates']
                  >['domainVerifications']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .certificates(toValue(params2))
          .domainVerifications(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
