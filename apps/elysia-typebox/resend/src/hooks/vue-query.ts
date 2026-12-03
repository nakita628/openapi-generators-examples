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

export function getApiKeysKey() {
  return ['api-keys'] as const
}

export function getAudiencesKey() {
  return ['audiences'] as const
}

export function getAutomationsKey() {
  return ['automations'] as const
}

export function getBroadcastsKey() {
  return ['broadcasts'] as const
}

export function getContactPropertiesKey() {
  return ['contact-properties'] as const
}

export function getContactsKey() {
  return ['contacts'] as const
}

export function getDomainsKey() {
  return ['domains'] as const
}

export function getEmailsKey() {
  return ['emails'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getInboxesKey() {
  return ['inboxes'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getSegmentsKey() {
  return ['segments'] as const
}

export function getSuppressionsKey() {
  return ['suppressions'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getTopicsKey() {
  return ['topics'] as const
}

export function getUsageKey() {
  return ['usage'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getEmailsQueryKey(options?: Parameters<typeof client.emails.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emails', '/emails', keyArgs] as const
}

export function getEmailsQueryOptions(options?: Parameters<typeof client.emails.get>[0]) {
  return {
    queryKey: getEmailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmails<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
          ReturnType<typeof getEmailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.emails.get({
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

export function getPostEmailsMutationKey() {
  return ['emails', '/emails', 'POST'] as const
}

export function getPostEmailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.emails.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.emails.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.emails.post>[0]
      options?: Parameters<typeof client.emails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmails<
  TError = Exclude<Awaited<ReturnType<typeof client.emails.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.emails.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.emails.post>[0]
            options?: Parameters<typeof client.emails.post>[1]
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
  const mutationDefaults = getPostEmailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmailsEmailIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
) {
  return ['emails', '/emails/{email_id}', toValue(params)] as const
}

export function getEmailsEmailIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
  options?: Parameters<ReturnType<typeof client.emails>['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailsEmailIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .emails(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailsEmailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailsEmailIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailsEmailIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .emails(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchEmailsEmailIdMutationKey() {
  return ['emails', '/emails/{email_id}', 'PATCH'] as const
}

export function getPatchEmailsEmailIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emails>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.emails>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.emails>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEmailsEmailIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEmailsEmailId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.emails>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.emails>['patch']>[1]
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
  const mutationDefaults = getPatchEmailsEmailIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailsEmailIdCancelMutationKey() {
  return ['emails', '/emails/{email_id}/cancel', 'POST'] as const
}

export function getPostEmailsEmailIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emails>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.emails>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.emails>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailsEmailIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailsEmailIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.emails>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.emails>['cancel']['post']>[1]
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
  const mutationDefaults = getPostEmailsEmailIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getPostEmailsEmailIdShareMutationKey() {
  return ['emails', '/emails/{email_id}/share', 'POST'] as const
}

export function getPostEmailsEmailIdShareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails>['share']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emails>['share']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.emails>['share']['post']>[0]
      options?: Parameters<ReturnType<typeof client.emails>['share']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailsEmailIdShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails(toValue(params)).share.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailsEmailIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails>['share']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails>['share']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.emails>['share']['post']>[0]
            options?: Parameters<ReturnType<typeof client.emails>['share']['post']>[1]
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
  const mutationDefaults = getPostEmailsEmailIdShareMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailsBatchMutationKey() {
  return ['emails', '/emails/batch', 'POST'] as const
}

export function getPostEmailsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.emails.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.emails.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.emails.batch.post>[0]
      options?: Parameters<typeof client.emails.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.emails.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.emails.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.emails.batch.post>[0]
            options?: Parameters<typeof client.emails.batch.post>[1]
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
  const mutationDefaults = getPostEmailsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmailsEmailIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
  options?: Parameters<ReturnType<typeof client.emails>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emails', '/emails/{email_id}/attachments', toValue(params), keyArgs] as const
}

export function getEmailsEmailIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
  options?: Parameters<ReturnType<typeof client.emails>['attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailsEmailIdAttachmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .emails(toValue(params))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailsEmailIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails>['attachments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails>['attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailsEmailIdAttachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailsEmailIdAttachmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .emails(toValue(params))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEmailsEmailIdAttachmentsAttachmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.emails>['attachments']>[0]>,
) {
  return [
    'emails',
    '/emails/{email_id}/attachments/{attachment_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEmailsEmailIdAttachmentsAttachmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.emails>['attachments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.emails>['attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailsEmailIdAttachmentsAttachmentIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .emails(toValue(params))
        .attachments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailsEmailIdAttachmentsAttachmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.emails>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.emails>['attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.emails>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.emails>['attachments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.emails>['attachments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailsEmailIdAttachmentsAttachmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.emails>['attachments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailsEmailIdAttachmentsAttachmentIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .emails(toValue(params))
          .attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEmailsReceivingQueryKey(
  options?: Parameters<typeof client.emails.receiving.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emails', '/emails/receiving', keyArgs] as const
}

export function getEmailsReceivingQueryOptions(
  options?: Parameters<typeof client.emails.receiving.get>[0],
) {
  return {
    queryKey: getEmailsReceivingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.emails.receiving.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailsReceiving<
  TData = Extract<Awaited<ReturnType<typeof client.emails.receiving.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.receiving.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.emails.receiving.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.emails.receiving.get>>, { error: null }>['data'],
          ReturnType<typeof getEmailsReceivingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.receiving.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailsReceivingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.emails.receiving.get({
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

export function getEmailsReceivingEmailIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.emails.receiving>[0]>,
) {
  return ['emails', '/emails/receiving/{email_id}', toValue(params)] as const
}

export function getEmailsReceivingEmailIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.emails.receiving>[0]>,
  options?: Parameters<ReturnType<typeof client.emails.receiving>['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailsReceivingEmailIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.emails
        .receiving(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailsReceivingEmailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emails.receiving>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailsReceivingEmailIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails.receiving>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailsReceivingEmailIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.emails
          .receiving(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEmailsReceivingEmailIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.emails.receiving>[0]>,
  options?: Parameters<ReturnType<typeof client.emails.receiving>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emails', '/emails/receiving/{email_id}/attachments', toValue(params), keyArgs] as const
}

export function getEmailsReceivingEmailIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.emails.receiving>[0]>,
  options?: Parameters<ReturnType<typeof client.emails.receiving>['attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailsReceivingEmailIdAttachmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.emails
        .receiving(toValue(params))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailsReceivingEmailIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emails.receiving>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailsReceivingEmailIdAttachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails.receiving>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailsReceivingEmailIdAttachmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.emails
          .receiving(toValue(params))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEmailsReceivingEmailIdAttachmentsAttachmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.emails.receiving>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.emails.receiving>['attachments']>[0]
  >,
) {
  return [
    'emails',
    '/emails/receiving/{email_id}/attachments/{attachment_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEmailsReceivingEmailIdAttachmentsAttachmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.emails.receiving>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.emails.receiving>['attachments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.emails.receiving>['attachments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getEmailsReceivingEmailIdAttachmentsAttachmentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.emails
        .receiving(toValue(params))
        .attachments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailsReceivingEmailIdAttachmentsAttachmentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emails.receiving>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.emails.receiving>['attachments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.emails.receiving>['attachments']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.emails.receiving>['attachments']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailsReceivingEmailIdAttachmentsAttachmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.emails.receiving>['attachments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEmailsReceivingEmailIdAttachmentsAttachmentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.emails
          .receiving(toValue(params))
          .attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEmailsMetricsQueryKey(
  options?: Parameters<typeof client.emails.metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emails', '/emails/metrics', keyArgs] as const
}

export function getEmailsMetricsQueryOptions(
  options?: Parameters<typeof client.emails.metrics.get>[0],
) {
  return {
    queryKey: getEmailsMetricsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.emails.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailsMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.emails.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.emails.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.emails.metrics.get>>, { error: null }>['data'],
          ReturnType<typeof getEmailsMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailsMetricsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.emails.metrics.get({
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

export function getDomainsQueryKey(options?: Parameters<typeof client.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains', keyArgs] as const
}

export function getDomainsQueryOptions(options?: Parameters<typeof client.domains.get>[0]) {
  return {
    queryKey: getDomainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          ReturnType<typeof getDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDomainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains.get({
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

export function getPostDomainsMutationKey() {
  return ['domains', '/domains', 'POST'] as const
}

export function getPostDomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.domains.post>[0]
      options?: Parameters<typeof client.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.domains.post>[0]
            options?: Parameters<typeof client.domains.post>[1]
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
  const mutationDefaults = getPostDomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomainsDomainIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
) {
  return ['domains', '/domains/{domain_id}', toValue(params)] as const
}

export function getDomainsDomainIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsDomainIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsDomainIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDomainsDomainIdMutationKey() {
  return ['domains', '/domains/{domain_id}', 'DELETE'] as const
}

export function getDeleteDomainsDomainIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomainsDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomainsDomainId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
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
  const mutationDefaults = getDeleteDomainsDomainIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDomainsDomainIdMutationKey() {
  return ['domains', '/domains/{domain_id}', 'PATCH'] as const
}

export function getPatchDomainsDomainIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDomainsDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDomainsDomainId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['patch']>[1]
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
  const mutationDefaults = getPatchDomainsDomainIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDomainsDomainIdVerifyMutationKey() {
  return ['domains', '/domains/{domain_id}/verify', 'POST'] as const
}

export function getPostDomainsDomainIdVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainIdVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['verify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['verify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['verify']['post']>[1]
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
  const mutationDefaults = getPostDomainsDomainIdVerifyMutationOptions<TError, TOnMutateResult>(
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

export function getPostDomainsDomainIdForgeMutationKey() {
  return ['domains', '/domains/{domain_id}/forge', 'POST'] as const
}

export function getPostDomainsDomainIdForgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['forge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['forge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['forge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['forge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainIdForgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).forge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainIdForge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['forge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['forge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['forge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['forge']['post']>[1]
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
  const mutationDefaults = getPostDomainsDomainIdForgeMutationOptions<TError, TOnMutateResult>(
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

export function getPostDomainsClaimMutationKey() {
  return ['domains', '/domains/claim', 'POST'] as const
}

export function getPostDomainsClaimMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.claim.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.domains.claim.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.domains.claim.post>[0]
      options?: Parameters<typeof client.domains.claim.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsClaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains.claim.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsClaim<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.claim.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.domains.claim.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.domains.claim.post>[0]
            options?: Parameters<typeof client.domains.claim.post>[1]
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
  const mutationDefaults = getPostDomainsClaimMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomainsDomainIdClaimQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
) {
  return ['domains', '/domains/{domain_id}/claim', toValue(params)] as const
}

export function getDomainsDomainIdClaimQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['claim']['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsDomainIdClaimQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .claim.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainIdClaim<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainIdClaimQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['claim']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsDomainIdClaimQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .claim.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDomainsDomainIdClaimVerifyMutationKey() {
  return ['domains', '/domains/{domain_id}/claim/verify', 'POST'] as const
}

export function getPostDomainsDomainIdClaimVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.domains>['claim']['verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['claim']['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainIdClaimVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).claim.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainIdClaimVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['verify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.domains>['claim']['verify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['claim']['verify']['post']>[1]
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
  const mutationDefaults = getPostDomainsDomainIdClaimVerifyMutationOptions<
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

export function getApiKeysQueryKey(options?: Parameters<(typeof client)['api-keys']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api-keys', '/api-keys', keyArgs] as const
}

export function getApiKeysQueryOptions(
  options?: Parameters<(typeof client)['api-keys']['get']>[0],
) {
  return {
    queryKey: getApiKeysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['api-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
          ReturnType<typeof getApiKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiKeysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['api-keys'].get({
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

export function getPostApiKeysMutationKey() {
  return ['api-keys', '/api-keys', 'POST'] as const
}

export function getPostApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['api-keys']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['api-keys']['post']>[0]
      options?: Parameters<(typeof client)['api-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['api-keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['api-keys']['post']>[0]
            options?: Parameters<(typeof client)['api-keys']['post']>[1]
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
  const mutationDefaults = getPostApiKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiKeysApiKeyIdMutationKey() {
  return ['api-keys', '/api-keys/{api_key_id}', 'DELETE'] as const
}

export function getDeleteApiKeysApiKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeysApiKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiKeysApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiKeysApiKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiKeysApiKeyIdMutationKey() {
  return ['api-keys', '/api-keys/{api_key_id}', 'PATCH'] as const
}

export function getPatchApiKeysApiKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['api-keys']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['api-keys']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiKeysApiKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiKeysApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['api-keys']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['api-keys']>['patch']>[1]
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
  const mutationDefaults = getPatchApiKeysApiKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauthGrantsQueryKey(options?: Parameters<typeof client.oauth.grants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/grants', keyArgs] as const
}

export function getOauthGrantsQueryOptions(
  options?: Parameters<typeof client.oauth.grants.get>[0],
) {
  return {
    queryKey: getOauthGrantsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth.grants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauthGrants<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.grants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.grants.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.oauth.grants.get>>, { error: null }>['data'],
          ReturnType<typeof getOauthGrantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth.grants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauthGrantsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth.grants.get({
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

export function getDeleteOauthGrantsOauthGrantIdMutationKey() {
  return ['oauth', '/oauth/grants/{oauth_grant_id}', 'DELETE'] as const
}

export function getDeleteOauthGrantsOauthGrantIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth.grants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.oauth.grants>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth.grants>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.oauth.grants>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.oauth.grants>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOauthGrantsOauthGrantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.grants(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOauthGrantsOauthGrantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth.grants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.oauth.grants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oauth.grants>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.oauth.grants>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.oauth.grants>['delete']>[1]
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
  const mutationDefaults = getDeleteOauthGrantsOauthGrantIdMutationOptions<TError, TOnMutateResult>(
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

export function getTemplatesQueryKey(options?: Parameters<typeof client.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates', keyArgs] as const
}

export function getTemplatesQueryOptions(options?: Parameters<typeof client.templates.get>[0]) {
  return {
    queryKey: getTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          ReturnType<typeof getTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.templates.get({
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

export function getPostTemplatesMutationKey() {
  return ['templates', '/templates', 'POST'] as const
}

export function getPostTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.post>[0]
      options?: Parameters<typeof client.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.templates.post>[0]
            options?: Parameters<typeof client.templates.post>[1]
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
  const mutationDefaults = getPostTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTemplatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
) {
  return ['templates', '/templates/{id}', toValue(params)] as const
}

export function getTemplatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTemplatesIdMutationKey() {
  return ['templates', '/templates/{id}', 'DELETE'] as const
}

export function getDeleteTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['delete']>[1]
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
  const mutationDefaults = getDeleteTemplatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTemplatesIdMutationKey() {
  return ['templates', '/templates/{id}', 'PATCH'] as const
}

export function getPatchTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.templates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['patch']>[1]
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
  const mutationDefaults = getPatchTemplatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTemplatesIdPublishMutationKey() {
  return ['templates', '/templates/{id}/publish', 'POST'] as const
}

export function getPostTemplatesIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.templates>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(toValue(params)).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['publish']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.templates>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['publish']['post']>[1]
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
  const mutationDefaults = getPostTemplatesIdPublishMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTemplatesIdDuplicateMutationKey() {
  return ['templates', '/templates/{id}/duplicate', 'POST'] as const
}

export function getPostTemplatesIdDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.templates>['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesIdDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(toValue(params)).duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesIdDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['duplicate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.templates>['duplicate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['duplicate']['post']>[1]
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
  const mutationDefaults = getPostTemplatesIdDuplicateMutationOptions<TError, TOnMutateResult>(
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

export function getAudiencesQueryKey() {
  return ['audiences', '/audiences'] as const
}

export function getAudiencesQueryOptions(options?: Parameters<typeof client.audiences.get>[0]) {
  return {
    queryKey: getAudiencesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.audiences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAudiences<
  TData = Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
          ReturnType<typeof getAudiencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audiences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAudiencesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.audiences.get({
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

export function getPostAudiencesMutationKey() {
  return ['audiences', '/audiences', 'POST'] as const
}

export function getPostAudiencesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.audiences.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.audiences.post>[0]
      options?: Parameters<typeof client.audiences.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAudiencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audiences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAudiences<
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.audiences.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.audiences.post>[0]
            options?: Parameters<typeof client.audiences.post>[1]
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
  const mutationDefaults = getPostAudiencesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAudiencesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>,
) {
  return ['audiences', '/audiences/{id}', toValue(params)] as const
}

export function getAudiencesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>,
  options?: Parameters<ReturnType<typeof client.audiences>['get']>[0],
) {
  return {
    queryKey: computed(() => getAudiencesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .audiences(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAudiencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAudiencesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audiences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAudiencesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .audiences(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAudiencesIdMutationKey() {
  return ['audiences', '/audiences/{id}', 'DELETE'] as const
}

export function getDeleteAudiencesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audiences>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.audiences>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.audiences>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAudiencesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audiences(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAudiencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.audiences>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.audiences>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.audiences>['delete']>[1]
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
  const mutationDefaults = getDeleteAudiencesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsQueryKey(options?: Parameters<typeof client.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts', keyArgs] as const
}

export function getContactsQueryOptions(options?: Parameters<typeof client.contacts.get>[0]) {
  return {
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
          ReturnType<typeof getContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts.get({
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

export function getPostContactsMutationKey() {
  return ['contacts', '/contacts', 'POST'] as const
}

export function getPostContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.post>[0]
      options?: Parameters<typeof client.contacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.post>[0]
            options?: Parameters<typeof client.contacts.post>[1]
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
  const mutationDefaults = getPostContactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsImportsQueryKey(
  options?: Parameters<typeof client.contacts.imports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/imports', keyArgs] as const
}

export function getContactsImportsQueryOptions(
  options?: Parameters<typeof client.contacts.imports.get>[0],
) {
  return {
    queryKey: getContactsImportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts.imports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContactsImports<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.imports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.imports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.imports.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.contacts.imports.get>>, { error: null }>['data'],
          ReturnType<typeof getContactsImportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.imports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsImportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts.imports.get({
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

export function getPostContactsImportsMutationKey() {
  return ['contacts', '/contacts/imports', 'POST'] as const
}

export function getPostContactsImportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.imports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.imports.post>[0]
      options?: Parameters<typeof client.contacts.imports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.imports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsImports<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.contacts.imports.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.imports.post>[0]
            options?: Parameters<typeof client.contacts.imports.post>[1]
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
  const mutationDefaults = getPostContactsImportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsImportsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.imports>[0]>,
) {
  return ['contacts', '/contacts/imports/{id}', toValue(params)] as const
}

export function getContactsImportsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.imports>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts.imports>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsImportsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts
        .imports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsImportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.imports>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.imports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.imports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.imports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsImportsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsImportsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts
          .imports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContactsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
) {
  return ['contacts', '/contacts/{id}', toValue(params)] as const
}

export function getContactsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteContactsIdMutationKey() {
  return ['contacts', '/contacts/{id}', 'DELETE'] as const
}

export function getDeleteContactsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contacts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.contacts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.contacts>['delete']>[1]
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
  const mutationDefaults = getDeleteContactsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchContactsIdMutationKey() {
  return ['contacts', '/contacts/{id}', 'PATCH'] as const
}

export function getPatchContactsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchContactsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchContactsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.contacts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.contacts>['patch']>[1]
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
  const mutationDefaults = getPatchContactsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBroadcastsQueryKey(options?: Parameters<typeof client.broadcasts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['broadcasts', '/broadcasts', keyArgs] as const
}

export function getBroadcastsQueryOptions(options?: Parameters<typeof client.broadcasts.get>[0]) {
  return {
    queryKey: getBroadcastsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.broadcasts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBroadcasts<
  TData = Extract<Awaited<ReturnType<typeof client.broadcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.broadcasts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.broadcasts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.broadcasts.get>>, { error: null }>['data'],
          ReturnType<typeof getBroadcastsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.broadcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBroadcastsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.broadcasts.get({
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

export function getPostBroadcastsMutationKey() {
  return ['broadcasts', '/broadcasts', 'POST'] as const
}

export function getPostBroadcastsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.broadcasts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.broadcasts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.broadcasts.post>[0]
      options?: Parameters<typeof client.broadcasts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBroadcastsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.broadcasts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBroadcasts<
  TError = Exclude<Awaited<ReturnType<typeof client.broadcasts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.broadcasts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.broadcasts.post>[0]
            options?: Parameters<typeof client.broadcasts.post>[1]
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
  const mutationDefaults = getPostBroadcastsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBroadcastsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
) {
  return ['broadcasts', '/broadcasts/{id}', toValue(params)] as const
}

export function getBroadcastsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
  options?: Parameters<ReturnType<typeof client.broadcasts>['get']>[0],
) {
  return {
    queryKey: computed(() => getBroadcastsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .broadcasts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBroadcastsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.broadcasts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcasts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcasts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBroadcastsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.broadcasts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBroadcastsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .broadcasts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBroadcastsIdMutationKey() {
  return ['broadcasts', '/broadcasts/{id}', 'DELETE'] as const
}

export function getDeleteBroadcastsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.broadcasts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.broadcasts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.broadcasts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBroadcastsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.broadcasts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBroadcastsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcasts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.broadcasts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.broadcasts>['delete']>[1]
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
  const mutationDefaults = getDeleteBroadcastsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBroadcastsIdMutationKey() {
  return ['broadcasts', '/broadcasts/{id}', 'PATCH'] as const
}

export function getPatchBroadcastsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.broadcasts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.broadcasts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.broadcasts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBroadcastsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.broadcasts(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBroadcastsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcasts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.broadcasts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.broadcasts>['patch']>[1]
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
  const mutationDefaults = getPatchBroadcastsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBroadcastsIdSendMutationKey() {
  return ['broadcasts', '/broadcasts/{id}/send', 'POST'] as const
}

export function getPostBroadcastsIdSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.broadcasts>['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.broadcasts>['send']['post']>[0]
      options?: Parameters<ReturnType<typeof client.broadcasts>['send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBroadcastsIdSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.broadcasts(toValue(params)).send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBroadcastsIdSend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcasts>['send']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.broadcasts>['send']['post']>[0]
            options?: Parameters<ReturnType<typeof client.broadcasts>['send']['post']>[1]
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
  const mutationDefaults = getPostBroadcastsIdSendMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBroadcastsIdCancelMutationKey() {
  return ['broadcasts', '/broadcasts/{id}/cancel', 'POST'] as const
}

export function getPostBroadcastsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.broadcasts>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.broadcasts>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.broadcasts>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBroadcastsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.broadcasts(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBroadcastsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcasts>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.broadcasts>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.broadcasts>['cancel']['post']>[1]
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
  const mutationDefaults = getPostBroadcastsIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBroadcastsIdDuplicateMutationKey() {
  return ['broadcasts', '/broadcasts/{id}/duplicate', 'POST'] as const
}

export function getPostBroadcastsIdDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.broadcasts>['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.broadcasts>['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.broadcasts>['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBroadcastsIdDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.broadcasts(toValue(params)).duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBroadcastsIdDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcasts>['duplicate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.broadcasts>['duplicate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.broadcasts>['duplicate']['post']>[1]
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
  const mutationDefaults = getPostBroadcastsIdDuplicateMutationOptions<TError, TOnMutateResult>(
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

export function getBroadcastsIdRecipientsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
  options: Parameters<ReturnType<typeof client.broadcasts>['recipients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['broadcasts', '/broadcasts/{id}/recipients', toValue(params), keyArgs] as const
}

export function getBroadcastsIdRecipientsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
  options: Parameters<ReturnType<typeof client.broadcasts>['recipients']['get']>[0],
) {
  return {
    queryKey: computed(() => getBroadcastsIdRecipientsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .broadcasts(toValue(params))
        .recipients.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBroadcastsIdRecipients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['recipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['recipients']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcasts>['recipients']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcasts>['recipients']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBroadcastsIdRecipientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.broadcasts>['recipients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBroadcastsIdRecipientsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .broadcasts(toValue(params))
          .recipients.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBroadcastsIdClickedLinksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
  options?: Parameters<ReturnType<typeof client.broadcasts>['clicked-links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['broadcasts', '/broadcasts/{id}/clicked-links', toValue(params), keyArgs] as const
}

export function getBroadcastsIdClickedLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
  options?: Parameters<ReturnType<typeof client.broadcasts>['clicked-links']['get']>[0],
) {
  return {
    queryKey: computed(() => getBroadcastsIdClickedLinksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .broadcasts(toValue(params))
        ['clicked-links'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBroadcastsIdClickedLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['clicked-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['clicked-links']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcasts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcasts>['clicked-links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcasts>['clicked-links']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBroadcastsIdClickedLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.broadcasts>['clicked-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBroadcastsIdClickedLinksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .broadcasts(toValue(params))
          ['clicked-links'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksQueryKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions(options?: Parameters<typeof client.webhooks.get>[0]) {
  return {
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks.get({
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

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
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
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksWebhookIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
) {
  return ['webhooks', '/webhooks/{webhook_id}', toValue(params)] as const
}

export function getWebhooksWebhookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksWebhookIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksWebhookIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksWebhookIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDeleteWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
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
  const mutationDefaults = getDeleteWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}', 'PATCH'] as const
}

export function getPatchWebhooksWebhookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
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
  const mutationDefaults = getPatchWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksWebhookIdSigningSecretRotateMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}/signing-secret/rotate', 'POST'] as const
}

export function getPostWebhooksWebhookIdSigningSecretRotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks>['signing-secret']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['signing-secret']['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['signing-secret']['rotate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.webhooks>['signing-secret']['rotate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksWebhookIdSigningSecretRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        ['signing-secret'].rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksWebhookIdSigningSecretRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks>['signing-secret']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.webhooks>['signing-secret']['rotate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.webhooks>['signing-secret']['rotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.webhooks>['signing-secret']['rotate']['post']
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
  const mutationDefaults = getPostWebhooksWebhookIdSigningSecretRotateMutationOptions<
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

export function getWebhooksWebhookIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{webhook_id}/events', toValue(params), keyArgs] as const
}

export function getWebhooksWebhookIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksWebhookIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksWebhookIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksWebhookIdEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksWebhookIdEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksWebhookIdEventsEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webhooks>['events']>[0]>,
) {
  return [
    'webhooks',
    '/webhooks/{webhook_id}/events/{event_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getWebhooksWebhookIdEventsEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webhooks>['events']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksWebhookIdEventsEventIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .events(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksWebhookIdEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webhooks>['events']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksWebhookIdEventsEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksWebhookIdEventsEventIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))
          .events(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWebhooksWebhookIdEventsEventIdReplayMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}/events/{event_id}/replay', 'POST'] as const
}

export function getPostWebhooksWebhookIdEventsEventIdReplayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['replay']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webhooks>['events']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['replay']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.webhooks>['events']>['replay']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.webhooks>['events']>['replay']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksWebhookIdEventsEventIdReplayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .events(toValue(params2))
        .replay.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksWebhookIdEventsEventIdReplay<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['replay']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webhooks>['events']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['replay']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.webhooks>['events']>['replay']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webhooks>['events']>['replay']['post']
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
  const mutationDefaults = getPostWebhooksWebhookIdEventsEventIdReplayMutationOptions<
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

export function getWebhooksWebhookIdEventsEventIdAttemptsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webhooks>['events']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.webhooks>['events']>['attempts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webhooks',
    '/webhooks/{webhook_id}/events/{event_id}/attempts',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWebhooksWebhookIdEventsEventIdAttemptsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webhooks>['events']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.webhooks>['events']>['attempts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWebhooksWebhookIdEventsEventIdAttemptsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .events(toValue(params2))
        .attempts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksWebhookIdEventsEventIdAttempts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['attempts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['attempts']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webhooks>['events']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.webhooks>['events']>['attempts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.webhooks>['events']>['attempts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksWebhookIdEventsEventIdAttemptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.webhooks>['events']>['attempts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWebhooksWebhookIdEventsEventIdAttemptsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))
          .events(toValue(params2))
          .attempts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSegmentsQueryKey(options?: Parameters<typeof client.segments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['segments', '/segments', keyArgs] as const
}

export function getSegmentsQueryOptions(options?: Parameters<typeof client.segments.get>[0]) {
  return {
    queryKey: getSegmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSegments<
  TData = Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
          ReturnType<typeof getSegmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSegmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.segments.get({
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

export function getPostSegmentsMutationKey() {
  return ['segments', '/segments', 'POST'] as const
}

export function getPostSegmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.segments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.segments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.segments.post>[0]
      options?: Parameters<typeof client.segments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.segments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.segments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.segments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.segments.post>[0]
            options?: Parameters<typeof client.segments.post>[1]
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
  const mutationDefaults = getPostSegmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSegmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>,
) {
  return ['segments', '/segments/{id}', toValue(params)] as const
}

export function getSegmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>,
  options?: Parameters<ReturnType<typeof client.segments>['get']>[0],
) {
  return {
    queryKey: computed(() => getSegmentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .segments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSegmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSegmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSegmentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .segments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSegmentsIdMutationKey() {
  return ['segments', '/segments/{id}', 'DELETE'] as const
}

export function getDeleteSegmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.segments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.segments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.segments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSegmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.segments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSegmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.segments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.segments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.segments>['delete']>[1]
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
  const mutationDefaults = getDeleteSegmentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSegmentsIdMutationKey() {
  return ['segments', '/segments/{id}', 'PATCH'] as const
}

export function getPatchSegmentsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.segments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.segments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.segments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSegmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.segments(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSegmentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.segments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.segments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.segments>['patch']>[1]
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
  const mutationDefaults = getPatchSegmentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSegmentsIdContactsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>,
  options?: Parameters<ReturnType<typeof client.segments>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['segments', '/segments/{id}/contacts', toValue(params), keyArgs] as const
}

export function getSegmentsIdContactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>,
  options?: Parameters<ReturnType<typeof client.segments>['contacts']['get']>[0],
) {
  return {
    queryKey: computed(() => getSegmentsIdContactsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .segments(toValue(params))
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSegmentsIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.segments>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.segments>['contacts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.segments>['contacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.segments>['contacts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSegmentsIdContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.segments>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSegmentsIdContactsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .segments(toValue(params))
          .contacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTopicsQueryKey(options?: Parameters<typeof client.topics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['topics', '/topics', keyArgs] as const
}

export function getTopicsQueryOptions(options?: Parameters<typeof client.topics.get>[0]) {
  return {
    queryKey: getTopicsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.topics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTopics<
  TData = Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
          ReturnType<typeof getTopicsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTopicsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.topics.get({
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

export function getPostTopicsMutationKey() {
  return ['topics', '/topics', 'POST'] as const
}

export function getPostTopicsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.topics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.topics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.topics.post>[0]
      options?: Parameters<typeof client.topics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTopicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.topics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.topics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.topics.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.topics.post>[0]
            options?: Parameters<typeof client.topics.post>[1]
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
  const mutationDefaults = getPostTopicsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTopicsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.topics>[0]>) {
  return ['topics', '/topics/{id}', toValue(params)] as const
}

export function getTopicsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.topics>[0]>,
  options?: Parameters<ReturnType<typeof client.topics>['get']>[0],
) {
  return {
    queryKey: computed(() => getTopicsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .topics(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTopicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.topics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTopicsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.topics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTopicsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .topics(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTopicsIdMutationKey() {
  return ['topics', '/topics/{id}', 'DELETE'] as const
}

export function getDeleteTopicsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.topics>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.topics>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.topics>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.topics>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTopicsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.topics(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTopicsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.topics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.topics>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.topics>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.topics>['delete']>[1]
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
  const mutationDefaults = getDeleteTopicsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTopicsIdMutationKey() {
  return ['topics', '/topics/{id}', 'PATCH'] as const
}

export function getPatchTopicsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.topics>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.topics>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.topics>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.topics>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTopicsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.topics(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTopicsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.topics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.topics>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.topics>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.topics>['patch']>[1]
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
  const mutationDefaults = getPatchTopicsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactPropertiesQueryKey(
  options?: Parameters<(typeof client)['contact-properties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contact-properties', '/contact-properties', keyArgs] as const
}

export function getContactPropertiesQueryOptions(
  options?: Parameters<(typeof client)['contact-properties']['get']>[0],
) {
  return {
    queryKey: getContactPropertiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['contact-properties'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContactProperties<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['contact-properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['contact-properties']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['contact-properties']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['contact-properties']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactPropertiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['contact-properties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactPropertiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['contact-properties'].get({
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

export function getPostContactPropertiesMutationKey() {
  return ['contact-properties', '/contact-properties', 'POST'] as const
}

export function getPostContactPropertiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['contact-properties']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['contact-properties']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['contact-properties']['post']>[0]
      options?: Parameters<(typeof client)['contact-properties']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['contact-properties'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactProperties<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['contact-properties']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['contact-properties']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['contact-properties']['post']>[0]
            options?: Parameters<(typeof client)['contact-properties']['post']>[1]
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
  const mutationDefaults = getPostContactPropertiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactPropertiesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-properties']>[0]>,
) {
  return ['contact-properties', '/contact-properties/{id}', toValue(params)] as const
}

export function getContactPropertiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-properties']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['contact-properties']>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactPropertiesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['contact-properties'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContactPropertiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-properties']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactPropertiesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['contact-properties']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactPropertiesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['contact-properties'](toValue(params)).get({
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

export function getDeleteContactPropertiesIdMutationKey() {
  return ['contact-properties', '/contact-properties/{id}', 'DELETE'] as const
}

export function getDeleteContactPropertiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['contact-properties']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['contact-properties']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['contact-properties']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactPropertiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['contact-properties'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactPropertiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-properties']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['contact-properties']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['contact-properties']>['delete']>[1]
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
  const mutationDefaults = getDeleteContactPropertiesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchContactPropertiesIdMutationKey() {
  return ['contact-properties', '/contact-properties/{id}', 'PATCH'] as const
}

export function getPatchContactPropertiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['contact-properties']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['contact-properties']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['contact-properties']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchContactPropertiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['contact-properties'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchContactPropertiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-properties']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['contact-properties']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['contact-properties']>['patch']>[1]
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
  const mutationDefaults = getPatchContactPropertiesIdMutationOptions<TError, TOnMutateResult>(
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

export function getContactsContactIdSegmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['segments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{contact_id}/segments', toValue(params), keyArgs] as const
}

export function getContactsContactIdSegmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['segments']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIdSegmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .segments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsContactIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIdSegmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsContactIdSegmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .segments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostContactsContactIdSegmentsSegmentIdMutationKey() {
  return ['contacts', '/contacts/{contact_id}/segments/{segment_id}', 'POST'] as const
}

export function getPostContactsContactIdSegmentsSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts>['segments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>['segments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>['segments']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.contacts>['segments']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.contacts>['segments']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsContactIdSegmentsSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .segments(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsContactIdSegmentsSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts>['segments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>['segments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>['segments']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.contacts>['segments']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.contacts>['segments']>['post']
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
  const mutationDefaults = getPostContactsContactIdSegmentsSegmentIdMutationOptions<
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

export function getDeleteContactsContactIdSegmentsSegmentIdMutationKey() {
  return ['contacts', '/contacts/{contact_id}/segments/{segment_id}', 'DELETE'] as const
}

export function getDeleteContactsContactIdSegmentsSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts>['segments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>['segments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>['segments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.contacts>['segments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.contacts>['segments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsContactIdSegmentsSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .segments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactsContactIdSegmentsSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts>['segments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>['segments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.contacts>['segments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.contacts>['segments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.contacts>['segments']>['delete']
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
  const mutationDefaults = getDeleteContactsContactIdSegmentsSegmentIdMutationOptions<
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

export function getContactsContactIdTopicsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{contact_id}/topics', toValue(params), keyArgs] as const
}

export function getContactsContactIdTopicsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['topics']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIdTopicsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .topics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsContactIdTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIdTopicsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsContactIdTopicsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .topics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchContactsContactIdTopicsMutationKey() {
  return ['contacts', '/contacts/{contact_id}/topics', 'PATCH'] as const
}

export function getPatchContactsContactIdTopicsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts>['topics']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['topics']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchContactsContactIdTopicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(toValue(params)).topics.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchContactsContactIdTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.contacts>['topics']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.contacts>['topics']['patch']>[1]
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
  const mutationDefaults = getPatchContactsContactIdTopicsMutationOptions<TError, TOnMutateResult>(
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

export function getLogsQueryKey(options?: Parameters<typeof client.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs', keyArgs] as const
}

export function getLogsQueryOptions(options?: Parameters<typeof client.logs.get>[0]) {
  return {
    queryKey: getLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
          ReturnType<typeof getLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.get({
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

export function getLogsLogIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>) {
  return ['logs', '/logs/{log_id}', toValue(params)] as const
}

export function getLogsLogIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  return {
    queryKey: computed(() => getLogsLogIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .logs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLogsLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogsLogIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLogsLogIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .logs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAutomationsQueryKey(options?: Parameters<typeof client.automations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automations', '/automations', keyArgs] as const
}

export function getAutomationsQueryOptions(options?: Parameters<typeof client.automations.get>[0]) {
  return {
    queryKey: getAutomationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutomations<
  TData = Extract<Awaited<ReturnType<typeof client.automations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.automations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.automations.get>>, { error: null }>['data'],
          ReturnType<typeof getAutomationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automations.get({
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

export function getPostAutomationsMutationKey() {
  return ['automations', '/automations', 'POST'] as const
}

export function getPostAutomationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.automations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.automations.post>[0]
      options?: Parameters<typeof client.automations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomations<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.automations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.automations.post>[0]
            options?: Parameters<typeof client.automations.post>[1]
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
  const mutationDefaults = getPostAutomationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAutomationsAutomationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
) {
  return ['automations', '/automations/{automation_id}', toValue(params)] as const
}

export function getAutomationsAutomationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  options?: Parameters<ReturnType<typeof client.automations>['get']>[0],
) {
  return {
    queryKey: computed(() => getAutomationsAutomationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .automations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsAutomationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsAutomationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAutomationsAutomationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .automations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAutomationsAutomationIdMutationKey() {
  return ['automations', '/automations/{automation_id}', 'DELETE'] as const
}

export function getDeleteAutomationsAutomationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.automations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.automations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAutomationsAutomationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAutomationsAutomationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.automations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations>['delete']>[1]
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
  const mutationDefaults = getDeleteAutomationsAutomationIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAutomationsAutomationIdMutationKey() {
  return ['automations', '/automations/{automation_id}', 'PATCH'] as const
}

export function getPatchAutomationsAutomationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.automations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.automations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAutomationsAutomationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAutomationsAutomationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.automations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.automations>['patch']>[1]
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
  const mutationDefaults = getPatchAutomationsAutomationIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAutomationsAutomationIdDuplicateMutationKey() {
  return ['automations', '/automations/{automation_id}/duplicate', 'POST'] as const
}

export function getPostAutomationsAutomationIdDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations>['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.automations>['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.automations>['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationsAutomationIdDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .automations(toValue(params))
        .duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationsAutomationIdDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations>['duplicate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.automations>['duplicate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.automations>['duplicate']['post']>[1]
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
  const mutationDefaults = getPostAutomationsAutomationIdDuplicateMutationOptions<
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

export function getPostAutomationsAutomationIdStopMutationKey() {
  return ['automations', '/automations/{automation_id}/stop', 'POST'] as const
}

export function getPostAutomationsAutomationIdStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.automations>['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.automations>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationsAutomationIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations(toValue(params)).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationsAutomationIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations>['stop']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.automations>['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.automations>['stop']['post']>[1]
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
  const mutationDefaults = getPostAutomationsAutomationIdStopMutationOptions<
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

export function getAutomationsAutomationIdRunsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  options?: Parameters<ReturnType<typeof client.automations>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automations', '/automations/{automation_id}/runs', toValue(params), keyArgs] as const
}

export function getAutomationsAutomationIdRunsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  options?: Parameters<ReturnType<typeof client.automations>['runs']['get']>[0],
) {
  return {
    queryKey: computed(() => getAutomationsAutomationIdRunsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .automations(toValue(params))
        .runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsAutomationIdRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['runs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations>['runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations>['runs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsAutomationIdRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automations>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAutomationsAutomationIdRunsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .automations(toValue(params))
          .runs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAutomationsAutomationIdRunsRunIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.automations>['runs']>[0]>,
) {
  return [
    'automations',
    '/automations/{automation_id}/runs/{run_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAutomationsAutomationIdRunsRunIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.automations>['runs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAutomationsAutomationIdRunsRunIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .automations(toValue(params))
        .runs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsAutomationIdRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.automations>['runs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsAutomationIdRunsRunIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAutomationsAutomationIdRunsRunIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .automations(toValue(params))
          .runs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAutomationsAutomationIdRunsRunIdCancelMutationKey() {
  return ['automations', '/automations/{automation_id}/runs/{run_id}/cancel', 'POST'] as const
}

export function getPostAutomationsAutomationIdRunsRunIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.automations>['runs']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.automations>['runs']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.automations>['runs']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationsAutomationIdRunsRunIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .automations(toValue(params))
        .runs(toValue(params2))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationsAutomationIdRunsRunIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.automations>['runs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.automations>['runs']>['cancel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.automations>['runs']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.automations>['runs']>['cancel']['post']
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
  const mutationDefaults = getPostAutomationsAutomationIdRunsRunIdCancelMutationOptions<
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

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions(options?: Parameters<typeof client.events.get>[0]) {
  return {
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.get({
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

export function getPostEventsMutationKey() {
  return ['events', '/events', 'POST'] as const
}

export function getPostEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.post>[0]
      options?: Parameters<typeof client.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.events.post>[0]
            options?: Parameters<typeof client.events.post>[1]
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
  const mutationDefaults = getPostEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEventsSendMutationKey() {
  return ['events', '/events/send', 'POST'] as const
}

export function getPostEventsSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.send.post>[0]
      options?: Parameters<typeof client.events.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsSend<
  TError = Exclude<Awaited<ReturnType<typeof client.events.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.send.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.events.send.post>[0]
            options?: Parameters<typeof client.events.send.post>[1]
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
  const mutationDefaults = getPostEventsSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventsIdentifierQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
) {
  return ['events', '/events/{identifier}', toValue(params)] as const
}

export function getEventsIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsIdentifierQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsIdentifierQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsIdentifierQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteEventsIdentifierMutationKey() {
  return ['events', '/events/{identifier}', 'DELETE'] as const
}

export function getDeleteEventsIdentifierMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.events>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.events>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventsIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEventsIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.events>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.events>['delete']>[1]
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
  const mutationDefaults = getDeleteEventsIdentifierMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchEventsIdentifierMutationKey() {
  return ['events', '/events/{identifier}', 'PATCH'] as const
}

export function getPatchEventsIdentifierMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.events>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.events>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEventsIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEventsIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.events>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.events>['patch']>[1]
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
  const mutationDefaults = getPatchEventsIdentifierMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSuppressionsQueryKey(options?: Parameters<typeof client.suppressions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suppressions', '/suppressions', keyArgs] as const
}

export function getSuppressionsQueryOptions(
  options?: Parameters<typeof client.suppressions.get>[0],
) {
  return {
    queryKey: getSuppressionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.suppressions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSuppressions<
  TData = Extract<Awaited<ReturnType<typeof client.suppressions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppressions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.suppressions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.suppressions.get>>, { error: null }>['data'],
          ReturnType<typeof getSuppressionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suppressions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSuppressionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.suppressions.get({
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

export function getPostSuppressionsMutationKey() {
  return ['suppressions', '/suppressions', 'POST'] as const
}

export function getPostSuppressionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.suppressions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.suppressions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.suppressions.post>[0]
      options?: Parameters<typeof client.suppressions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuppressionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suppressions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuppressions<
  TError = Exclude<Awaited<ReturnType<typeof client.suppressions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.suppressions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.suppressions.post>[0]
            options?: Parameters<typeof client.suppressions.post>[1]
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
  const mutationDefaults = getPostSuppressionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSuppressionsBatchAddMutationKey() {
  return ['suppressions', '/suppressions/batch/add', 'POST'] as const
}

export function getPostSuppressionsBatchAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.suppressions.batch.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.suppressions.batch.add.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.suppressions.batch.add.post>[0]
      options?: Parameters<typeof client.suppressions.batch.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuppressionsBatchAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suppressions.batch.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuppressionsBatchAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.suppressions.batch.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.suppressions.batch.add.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.suppressions.batch.add.post>[0]
            options?: Parameters<typeof client.suppressions.batch.add.post>[1]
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
  const mutationDefaults = getPostSuppressionsBatchAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSuppressionsBatchRemoveMutationKey() {
  return ['suppressions', '/suppressions/batch/remove', 'POST'] as const
}

export function getPostSuppressionsBatchRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppressions.batch.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.suppressions.batch.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.suppressions.batch.remove.post>[0]
      options?: Parameters<typeof client.suppressions.batch.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuppressionsBatchRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suppressions.batch.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuppressionsBatchRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppressions.batch.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.suppressions.batch.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.suppressions.batch.remove.post>[0]
            options?: Parameters<typeof client.suppressions.batch.remove.post>[1]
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
  const mutationDefaults = getPostSuppressionsBatchRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSuppressionsSuppressionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.suppressions>[0]>,
) {
  return ['suppressions', '/suppressions/{suppression}', toValue(params)] as const
}

export function getSuppressionsSuppressionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.suppressions>[0]>,
  options?: Parameters<ReturnType<typeof client.suppressions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSuppressionsSuppressionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .suppressions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSuppressionsSuppression<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppressions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppressions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.suppressions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suppressions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suppressions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSuppressionsSuppressionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suppressions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSuppressionsSuppressionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .suppressions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSuppressionsSuppressionMutationKey() {
  return ['suppressions', '/suppressions/{suppression}', 'DELETE'] as const
}

export function getDeleteSuppressionsSuppressionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppressions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.suppressions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suppressions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.suppressions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.suppressions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSuppressionsSuppressionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suppressions(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSuppressionsSuppression<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppressions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.suppressions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suppressions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.suppressions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.suppressions>['delete']>[1]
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
  const mutationDefaults = getDeleteSuppressionsSuppressionMutationOptions<TError, TOnMutateResult>(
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

export function getUsageQueryKey() {
  return ['usage', '/usage'] as const
}

export function getUsageQueryOptions(options?: Parameters<typeof client.usage.get>[0]) {
  return {
    queryKey: getUsageQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsage<
  TData = Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
          ReturnType<typeof getUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsageQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.usage.get({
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

export function getInboxesQueryKey(options?: Parameters<typeof client.inboxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inboxes', '/inboxes', keyArgs] as const
}

export function getInboxesQueryOptions(options?: Parameters<typeof client.inboxes.get>[0]) {
  return {
    queryKey: getInboxesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.inboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInboxes<
  TData = Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inboxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
          ReturnType<typeof getInboxesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inboxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInboxesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.inboxes.get({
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

export function getPostInboxesMutationKey() {
  return ['inboxes', '/inboxes', 'POST'] as const
}

export function getPostInboxesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inboxes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.inboxes.post>[0]
      options?: Parameters<typeof client.inboxes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inboxes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInboxes<
  TError = Exclude<Awaited<ReturnType<typeof client.inboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.inboxes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.inboxes.post>[0]
            options?: Parameters<typeof client.inboxes.post>[1]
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
  const mutationDefaults = getPostInboxesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInboxesInboxIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
) {
  return ['inboxes', '/inboxes/{inbox_id}', toValue(params)] as const
}

export function getInboxesInboxIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['get']>[0],
) {
  return {
    queryKey: computed(() => getInboxesInboxIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboxesInboxIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteInboxesInboxIdMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}', 'DELETE'] as const
}

export function getDeleteInboxesInboxIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.inboxes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.inboxes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInboxesInboxIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inboxes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInboxesInboxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.inboxes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.inboxes>['delete']>[1]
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
  const mutationDefaults = getDeleteInboxesInboxIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchInboxesInboxIdMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}', 'PATCH'] as const
}

export function getPatchInboxesInboxIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.inboxes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.inboxes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInboxesInboxIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inboxes(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInboxesInboxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.inboxes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.inboxes>['patch']>[1]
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
  const mutationDefaults = getPatchInboxesInboxIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInboxesInboxIdAgentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
) {
  return ['inboxes', '/inboxes/{inbox_id}/agent', toValue(params)] as const
}

export function getInboxesInboxIdAgentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['agent']['get']>[0],
) {
  return {
    queryKey: computed(() => getInboxesInboxIdAgentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .agent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxIdAgent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdAgentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['agent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboxesInboxIdAgentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .agent.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchInboxesInboxIdAgentMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/agent', 'PATCH'] as const
}

export function getPatchInboxesInboxIdAgentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.inboxes>['agent']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.inboxes>['agent']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInboxesInboxIdAgentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inboxes(toValue(params)).agent.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInboxesInboxIdAgent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.inboxes>['agent']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.inboxes>['agent']['patch']>[1]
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
  const mutationDefaults = getPatchInboxesInboxIdAgentMutationOptions<TError, TOnMutateResult>(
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

export function getInboxesInboxIdLabelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
) {
  return ['inboxes', '/inboxes/{inbox_id}/labels', toValue(params)] as const
}

export function getInboxesInboxIdLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getInboxesInboxIdLabelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxIdLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboxesInboxIdLabelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInboxesInboxIdLabelsMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/labels', 'POST'] as const
}

export function getPostInboxesInboxIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.inboxes>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.inboxes>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboxesInboxIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inboxes(toValue(params)).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInboxesInboxIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.inboxes>['labels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.inboxes>['labels']['post']>[1]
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
  const mutationDefaults = getPostInboxesInboxIdLabelsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteInboxesInboxIdLabelsLabelIdMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/labels/{label_id}', 'DELETE'] as const
}

export function getDeleteInboxesInboxIdLabelsLabelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['labels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['labels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['labels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['labels']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['labels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInboxesInboxIdLabelsLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .labels(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInboxesInboxIdLabelsLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['labels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['labels']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['labels']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.inboxes>['labels']>['delete']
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
  const mutationDefaults = getDeleteInboxesInboxIdLabelsLabelIdMutationOptions<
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

export function getPatchInboxesInboxIdLabelsLabelIdMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/labels/{label_id}', 'PATCH'] as const
}

export function getPatchInboxesInboxIdLabelsLabelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['labels']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['labels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['labels']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.inboxes>['labels']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['labels']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInboxesInboxIdLabelsLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .labels(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInboxesInboxIdLabelsLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['labels']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['labels']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.inboxes>['labels']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.inboxes>['labels']>['patch']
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
  const mutationDefaults = getPatchInboxesInboxIdLabelsLabelIdMutationOptions<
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

export function getInboxesInboxIdThreadsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['threads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inboxes', '/inboxes/{inbox_id}/threads', toValue(params), keyArgs] as const
}

export function getInboxesInboxIdThreadsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['threads']['get']>[0],
) {
  return {
    queryKey: computed(() => getInboxesInboxIdThreadsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .threads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxIdThreads<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdThreadsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['threads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboxesInboxIdThreadsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .threads.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInboxesInboxIdThreadsSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['threads']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inboxes', '/inboxes/{inbox_id}/threads/search', toValue(params), keyArgs] as const
}

export function getInboxesInboxIdThreadsSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['threads']['search']['get']>[0],
) {
  return {
    queryKey: computed(() => getInboxesInboxIdThreadsSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .threads.search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxIdThreadsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['search']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdThreadsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['threads']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboxesInboxIdThreadsSearchQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .threads.search.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInboxesInboxIdThreadsThreadIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
) {
  return [
    'inboxes',
    '/inboxes/{inbox_id}/threads/{thread_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInboxesInboxIdThreadsThreadIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>[0],
) {
  return {
    queryKey: computed(() => getInboxesInboxIdThreadsThreadIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .threads(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxIdThreadsThreadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdThreadsThreadIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboxesInboxIdThreadsThreadIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .threads(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteInboxesInboxIdThreadsThreadIdMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/threads/{thread_id}', 'DELETE'] as const
}

export function getDeleteInboxesInboxIdThreadsThreadIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInboxesInboxIdThreadsThreadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .threads(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInboxesInboxIdThreadsThreadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.inboxes>['threads']>['delete']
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
  const mutationDefaults = getDeleteInboxesInboxIdThreadsThreadIdMutationOptions<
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

export function getPatchInboxesInboxIdThreadsThreadIdMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/threads/{thread_id}', 'PATCH'] as const
}

export function getPatchInboxesInboxIdThreadsThreadIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInboxesInboxIdThreadsThreadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .threads(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInboxesInboxIdThreadsThreadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.inboxes>['threads']>['patch']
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
  const mutationDefaults = getPatchInboxesInboxIdThreadsThreadIdMutationOptions<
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

export function getPutInboxesInboxIdThreadsThreadIdLabelsMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/threads/{thread_id}/labels', 'PUT'] as const
}

export function getPutInboxesInboxIdThreadsThreadIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInboxesInboxIdThreadsThreadIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .threads(toValue(params2))
        .labels.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInboxesInboxIdThreadsThreadIdLabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['put']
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
  const mutationDefaults = getPutInboxesInboxIdThreadsThreadIdLabelsMutationOptions<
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

export function getPostInboxesInboxIdThreadsThreadIdLabelsMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/threads/{thread_id}/labels', 'POST'] as const
}

export function getPostInboxesInboxIdThreadsThreadIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboxesInboxIdThreadsThreadIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .threads(toValue(params2))
        .labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInboxesInboxIdThreadsThreadIdLabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']['post']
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
  const mutationDefaults = getPostInboxesInboxIdThreadsThreadIdLabelsMutationOptions<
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

export function getDeleteInboxesInboxIdThreadsThreadIdLabelsLabelIdMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/threads/{thread_id}/labels/{label_id}', 'DELETE'] as const
}

export function getDeleteInboxesInboxIdThreadsThreadIdLabelsLabelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInboxesInboxIdThreadsThreadIdLabelsLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .threads(toValue(params2))
        .labels(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInboxesInboxIdThreadsThreadIdLabelsLabelId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']
              >['delete']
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
  const mutationDefaults = getDeleteInboxesInboxIdThreadsThreadIdLabelsLabelIdMutationOptions<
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

export function getInboxesInboxIdThreadsThreadIdEmailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'inboxes',
    '/inboxes/{inbox_id}/threads/{thread_id}/emails',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInboxesInboxIdThreadsThreadIdEmailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInboxesInboxIdThreadsThreadIdEmailsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .threads(toValue(params2))
        .emails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxIdThreadsThreadIdEmails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdThreadsThreadIdEmailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInboxesInboxIdThreadsThreadIdEmailsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .threads(toValue(params2))
          .emails.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInboxesInboxIdThreadsThreadIdEmailsEmailIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0]
  >,
) {
  return [
    'inboxes',
    '/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getInboxesInboxIdThreadsThreadIdEmailsEmailIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInboxesInboxIdThreadsThreadIdEmailsEmailIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .threads(toValue(params2))
        .emails(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxIdThreadsThreadIdEmailsEmailId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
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
                  ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdThreadsThreadIdEmailsEmailIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInboxesInboxIdThreadsThreadIdEmailsEmailIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .threads(toValue(params2))
          .emails(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInboxesInboxIdThreadsThreadIdEmailsEmailIdReplyMutationKey() {
  return [
    'inboxes',
    '/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/reply',
    'POST',
  ] as const
}

export function getPostInboxesInboxIdThreadsThreadIdEmailsEmailIdReplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
        >['reply']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
          >['reply']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
        >['reply']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
        >['reply']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboxesInboxIdThreadsThreadIdEmailsEmailIdReplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .threads(toValue(params2))
        .emails(toValue(params3))
        .reply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInboxesInboxIdThreadsThreadIdEmailsEmailIdReply<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
        >['reply']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
                >['reply']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
              >['reply']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
              >['reply']['post']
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
  const mutationDefaults = getPostInboxesInboxIdThreadsThreadIdEmailsEmailIdReplyMutationOptions<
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

export function getPostInboxesInboxIdThreadsThreadIdEmailsEmailIdForwardMutationKey() {
  return [
    'inboxes',
    '/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/forward',
    'POST',
  ] as const
}

export function getPostInboxesInboxIdThreadsThreadIdEmailsEmailIdForwardMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
        >['forward']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
          >['forward']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
        >['forward']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
        >['forward']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboxesInboxIdThreadsThreadIdEmailsEmailIdForwardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .threads(toValue(params2))
        .emails(toValue(params3))
        .forward.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInboxesInboxIdThreadsThreadIdEmailsEmailIdForward<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
        >['forward']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['threads']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
                >['forward']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
              >['forward']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']
              >['forward']['post']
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
  const mutationDefaults = getPostInboxesInboxIdThreadsThreadIdEmailsEmailIdForwardMutationOptions<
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

export function getInboxesInboxIdDraftsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['drafts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inboxes', '/inboxes/{inbox_id}/drafts', toValue(params), keyArgs] as const
}

export function getInboxesInboxIdDraftsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['drafts']['get']>[0],
) {
  return {
    queryKey: computed(() => getInboxesInboxIdDraftsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .drafts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxIdDrafts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdDraftsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['drafts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboxesInboxIdDraftsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .drafts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInboxesInboxIdDraftsMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/drafts', 'POST'] as const
}

export function getPostInboxesInboxIdDraftsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.inboxes>['drafts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.inboxes>['drafts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboxesInboxIdDraftsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inboxes(toValue(params)).drafts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInboxesInboxIdDrafts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.inboxes>['drafts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.inboxes>['drafts']['post']>[1]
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
  const mutationDefaults = getPostInboxesInboxIdDraftsMutationOptions<TError, TOnMutateResult>(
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

export function getInboxesInboxIdDraftsDraftIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['drafts']>[0]>,
) {
  return [
    'inboxes',
    '/inboxes/{inbox_id}/drafts/{draft_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInboxesInboxIdDraftsDraftIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['drafts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getInboxesInboxIdDraftsDraftIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .drafts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxIdDraftsDraftId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['drafts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdDraftsDraftIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboxesInboxIdDraftsDraftIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .drafts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteInboxesInboxIdDraftsDraftIdMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/drafts/{draft_id}', 'DELETE'] as const
}

export function getDeleteInboxesInboxIdDraftsDraftIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['drafts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInboxesInboxIdDraftsDraftIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .drafts(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInboxesInboxIdDraftsDraftId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['drafts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.inboxes>['drafts']>['delete']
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
  const mutationDefaults = getDeleteInboxesInboxIdDraftsDraftIdMutationOptions<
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

export function getPatchInboxesInboxIdDraftsDraftIdMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/drafts/{draft_id}', 'PATCH'] as const
}

export function getPatchInboxesInboxIdDraftsDraftIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['drafts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInboxesInboxIdDraftsDraftIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .drafts(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInboxesInboxIdDraftsDraftId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['drafts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.inboxes>['drafts']>['patch']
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
  const mutationDefaults = getPatchInboxesInboxIdDraftsDraftIdMutationOptions<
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

export function getPostInboxesInboxIdDraftsDraftIdSendMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/drafts/{draft_id}/send', 'POST'] as const
}

export function getPostInboxesInboxIdDraftsDraftIdSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['drafts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['send']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.inboxes>['drafts']>['send']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboxesInboxIdDraftsDraftIdSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .drafts(toValue(params2))
        .send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInboxesInboxIdDraftsDraftIdSend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inboxes>['drafts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['send']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.inboxes>['drafts']>['send']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.inboxes>['drafts']>['send']['post']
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
  const mutationDefaults = getPostInboxesInboxIdDraftsDraftIdSendMutationOptions<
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
