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

export function getEmailsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(options?: Parameters<typeof client.emails.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsQueryKey>
  >({
    queryKey: getEmailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEmails<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmails<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.emails.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.emails.post>[0]
          options?: Parameters<typeof client.emails.post>[1]
        },
        TOnMutateResult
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

export function getEmailsEmailIdQueryKey(params: Parameters<typeof client.emails>[0]) {
  return ['emails', '/emails/{email_id}', params] as const
}

export function getEmailsEmailIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.emails>[0],
  options?: Parameters<ReturnType<typeof client.emails>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsEmailIdQueryKey>
  >({
    queryKey: getEmailsEmailIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .emails(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmailsEmailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsEmailIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmailsEmailIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailsEmailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsEmailIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmailsEmailIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchEmailsEmailIdMutationKey() {
  return ['emails', '/emails/{email_id}', 'PATCH'] as const
}

export function getPatchEmailsEmailIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.emails>[0]) {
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
      const { data, error } = await client.emails(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEmailsEmailId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.emails>[0]) {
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
      const { data, error } = await client.emails(params).cancel.post(body, options)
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
  params: Parameters<typeof client.emails>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.emails>[0]) {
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
      const { data, error } = await client.emails(params).share.post(body, options)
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
  params: Parameters<typeof client.emails>[0],
  options?: {
    mutation?: Omit<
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.emails.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.emails.batch.post>[0]
          options?: Parameters<typeof client.emails.batch.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.emails>[0],
  options?: Parameters<ReturnType<typeof client.emails>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emails', '/emails/{email_id}/attachments', params, keyArgs] as const
}

export function getEmailsEmailIdAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emails>[0],
  options?: Parameters<ReturnType<typeof client.emails>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emails>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsEmailIdAttachmentsQueryKey>
  >({
    queryKey: getEmailsEmailIdAttachmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .emails(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.emails>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsEmailIdAttachmentsQueryKey>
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
      ...getEmailsEmailIdAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmailsEmailIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsEmailIdAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmailsEmailIdAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEmailsEmailIdAttachmentsAttachmentIdQueryKey(
  params: Parameters<typeof client.emails>[0],
  params2: Parameters<ReturnType<typeof client.emails>['attachments']>[0],
) {
  return ['emails', '/emails/{email_id}/attachments/{attachment_id}', params, params2] as const
}

export function getEmailsEmailIdAttachmentsAttachmentIdQueryOptions<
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
  params: Parameters<typeof client.emails>[0],
  params2: Parameters<ReturnType<typeof client.emails>['attachments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.emails>['attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.emails>['attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsEmailIdAttachmentsAttachmentIdQueryKey>
  >({
    queryKey: getEmailsEmailIdAttachmentsAttachmentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .emails(params)
        .attachments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.emails>[0],
  params2: Parameters<ReturnType<typeof client.emails>['attachments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.emails>['attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsEmailIdAttachmentsAttachmentIdQueryKey>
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
      ...getEmailsEmailIdAttachmentsAttachmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmailsEmailIdAttachmentsAttachmentId<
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
  params: Parameters<typeof client.emails>[0],
  params2: Parameters<ReturnType<typeof client.emails>['attachments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.emails>['attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsEmailIdAttachmentsAttachmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.emails>['attachments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmailsEmailIdAttachmentsAttachmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function getEmailsReceivingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.emails.receiving.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.receiving.get>>['error'], null>,
>(options?: Parameters<typeof client.emails.receiving.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.emails.receiving.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsReceivingQueryKey>
  >({
    queryKey: getEmailsReceivingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.emails.receiving.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEmailsReceiving<
  TData = Extract<Awaited<ReturnType<typeof client.emails.receiving.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.receiving.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emails.receiving.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsReceivingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.receiving.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmailsReceivingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailsReceiving<
  TData = Extract<Awaited<ReturnType<typeof client.emails.receiving.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.receiving.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emails.receiving.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsReceivingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.receiving.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmailsReceivingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEmailsReceivingEmailIdQueryKey(
  params: Parameters<typeof client.emails.receiving>[0],
) {
  return ['emails', '/emails/receiving/{email_id}', params] as const
}

export function getEmailsReceivingEmailIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emails.receiving>[0],
  options?: Parameters<ReturnType<typeof client.emails.receiving>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsReceivingEmailIdQueryKey>
  >({
    queryKey: getEmailsReceivingEmailIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.emails
        .receiving(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.emails.receiving>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsReceivingEmailIdQueryKey>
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
      ...getEmailsReceivingEmailIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmailsReceivingEmailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emails.receiving>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsReceivingEmailIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails.receiving>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmailsReceivingEmailIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEmailsReceivingEmailIdAttachmentsQueryKey(
  params: Parameters<typeof client.emails.receiving>[0],
  options?: Parameters<ReturnType<typeof client.emails.receiving>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emails', '/emails/receiving/{email_id}/attachments', params, keyArgs] as const
}

export function getEmailsReceivingEmailIdAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emails.receiving>[0],
  options?: Parameters<ReturnType<typeof client.emails.receiving>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsReceivingEmailIdAttachmentsQueryKey>
  >({
    queryKey: getEmailsReceivingEmailIdAttachmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.emails
        .receiving(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.emails.receiving>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsReceivingEmailIdAttachmentsQueryKey>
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
      ...getEmailsReceivingEmailIdAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmailsReceivingEmailIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emails.receiving>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsReceivingEmailIdAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails.receiving>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmailsReceivingEmailIdAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEmailsReceivingEmailIdAttachmentsAttachmentIdQueryKey(
  params: Parameters<typeof client.emails.receiving>[0],
  params2: Parameters<ReturnType<typeof client.emails.receiving>['attachments']>[0],
) {
  return [
    'emails',
    '/emails/receiving/{email_id}/attachments/{attachment_id}',
    params,
    params2,
  ] as const
}

export function getEmailsReceivingEmailIdAttachmentsAttachmentIdQueryOptions<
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
  params: Parameters<typeof client.emails.receiving>[0],
  params2: Parameters<ReturnType<typeof client.emails.receiving>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.emails.receiving>['attachments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsReceivingEmailIdAttachmentsAttachmentIdQueryKey>
  >({
    queryKey: getEmailsReceivingEmailIdAttachmentsAttachmentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.emails
        .receiving(params)
        .attachments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.emails.receiving>[0],
  params2: Parameters<ReturnType<typeof client.emails.receiving>['attachments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsReceivingEmailIdAttachmentsAttachmentIdQueryKey>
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
      ...getEmailsReceivingEmailIdAttachmentsAttachmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmailsReceivingEmailIdAttachmentsAttachmentId<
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
  params: Parameters<typeof client.emails.receiving>[0],
  params2: Parameters<ReturnType<typeof client.emails.receiving>['attachments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.emails.receiving>['attachments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsReceivingEmailIdAttachmentsAttachmentIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getEmailsReceivingEmailIdAttachmentsAttachmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function getEmailsMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.emails.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.emails.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.emails.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsMetricsQueryKey>
  >({
    queryKey: getEmailsMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.emails.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEmailsMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.emails.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emails.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmailsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailsMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.emails.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emails.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmailsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDomainsQueryKey(options?: Parameters<typeof client.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains', keyArgs] as const
}

export function getDomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsQueryKey>
  >({
    queryKey: getDomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.domains.post>[0]
          options?: Parameters<typeof client.domains.post>[1]
        },
        TOnMutateResult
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

export function getDomainsDomainIdQueryKey(params: Parameters<typeof client.domains>[0]) {
  return ['domains', '/domains/{domain_id}', params] as const
}

export function getDomainsDomainIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsDomainIdQueryKey>
  >({
    queryKey: getDomainsDomainIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsDomainIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsDomainIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomainsDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsDomainIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsDomainIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDomainsDomainIdMutationKey() {
  return ['domains', '/domains/{domain_id}', 'DELETE'] as const
}

export function getDeleteDomainsDomainIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domains>[0]) {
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
      const { data, error } = await client.domains(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomainsDomainId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.domains>[0]) {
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
      const { data, error } = await client.domains(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDomainsDomainId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.domains>[0]) {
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
      const { data, error } = await client.domains(params).verify.post(body, options)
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
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.domains>[0]) {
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
      const { data, error } = await client.domains(params).forge.post(body, options)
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
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: Omit<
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.domains.claim.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.domains.claim.post>[0]
          options?: Parameters<typeof client.domains.claim.post>[1]
        },
        TOnMutateResult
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

export function getDomainsDomainIdClaimQueryKey(params: Parameters<typeof client.domains>[0]) {
  return ['domains', '/domains/{domain_id}/claim', params] as const
}

export function getDomainsDomainIdClaimQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['claim']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsDomainIdClaimQueryKey>
  >({
    queryKey: getDomainsDomainIdClaimQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)
        .claim.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.domains>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsDomainIdClaimQueryKey>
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
      ...getDomainsDomainIdClaimQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomainsDomainIdClaim<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['claim']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsDomainIdClaimQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['claim']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDomainsDomainIdClaimQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.domains>[0]) {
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
      const { data, error } = await client.domains(params).claim.verify.post(body, options)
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
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: Omit<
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

export function getApiKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['api-keys']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysQueryKey>
  >({
    queryKey: getApiKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['api-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['api-keys']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['api-keys']['post']>[0]
          options?: Parameters<(typeof client)['api-keys']['post']>[1]
        },
        TOnMutateResult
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
>(params: Parameters<(typeof client)['api-keys']>[0]) {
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
      const { data, error } = await client['api-keys'](params).delete(body, options)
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
  params: Parameters<(typeof client)['api-keys']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<(typeof client)['api-keys']>[0]) {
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
      const { data, error } = await client['api-keys'](params).patch(body, options)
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
  params: Parameters<(typeof client)['api-keys']>[0],
  options?: {
    mutation?: Omit<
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

export function getOauthGrantsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.grants.get>>['error'], null>,
>(options?: Parameters<typeof client.oauth.grants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.grants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthGrantsQueryKey>
  >({
    queryKey: getOauthGrantsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth.grants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOauthGrants<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.grants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.grants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauthGrantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth.grants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOauthGrantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOauthGrants<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.grants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.grants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauthGrantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth.grants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOauthGrantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.oauth.grants>[0]) {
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
      const { data, error } = await client.oauth.grants(params).delete(body, options)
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
  params: Parameters<typeof client.oauth.grants>[0],
  options?: {
    mutation?: Omit<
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

export function getTemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options?: Parameters<typeof client.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesQueryKey>
  >({
    queryKey: getTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.templates.post>[0]
          options?: Parameters<typeof client.templates.post>[1]
        },
        TOnMutateResult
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

export function getTemplatesIdQueryKey(params: Parameters<typeof client.templates>[0]) {
  return ['templates', '/templates/{id}', params] as const
}

export function getTemplatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesIdQueryKey>
  >({
    queryKey: getTemplatesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTemplatesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTemplatesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.templates>[0]) {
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
      const { data, error } = await client.templates(params).delete(body, options)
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
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.templates>[0]) {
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
      const { data, error } = await client.templates(params).patch(body, options)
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
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.templates>[0]) {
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
      const { data, error } = await client.templates(params).publish.post(body, options)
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
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.templates>[0]) {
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
      const { data, error } = await client.templates(params).duplicate.post(body, options)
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
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: Omit<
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

export function getAudiencesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.get>>['error'], null>,
>(options?: Parameters<typeof client.audiences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAudiencesQueryKey>
  >({
    queryKey: getAudiencesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audiences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAudiences<
  TData = Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAudiencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audiences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAudiencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAudiences<
  TData = Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAudiencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audiences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAudiencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.audiences.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.audiences.post>[0]
          options?: Parameters<typeof client.audiences.post>[1]
        },
        TOnMutateResult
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

export function getAudiencesIdQueryKey(params: Parameters<typeof client.audiences>[0]) {
  return ['audiences', '/audiences/{id}', params] as const
}

export function getAudiencesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.audiences>[0],
  options?: Parameters<ReturnType<typeof client.audiences>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAudiencesIdQueryKey>
  >({
    queryKey: getAudiencesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .audiences(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAudiencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.audiences>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAudiencesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audiences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAudiencesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAudiencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.audiences>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAudiencesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audiences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAudiencesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.audiences>[0]) {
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
      const { data, error } = await client.audiences(params).delete(body, options)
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
  params: Parameters<typeof client.audiences>[0],
  options?: {
    mutation?: Omit<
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

export function getContactsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(options?: Parameters<typeof client.contacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsQueryKey>
  >({
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.post>[0]
          options?: Parameters<typeof client.contacts.post>[1]
        },
        TOnMutateResult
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

export function getContactsImportsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.imports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.imports.get>>['error'], null>,
>(options?: Parameters<typeof client.contacts.imports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.imports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsImportsQueryKey>
  >({
    queryKey: getContactsImportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.imports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactsImports<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.imports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.imports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.imports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsImportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.imports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsImportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsImports<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.imports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.imports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.imports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsImportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.imports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsImportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.imports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.imports.post>[0]
          options?: Parameters<typeof client.contacts.imports.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.contacts.imports>[0],
) {
  return ['contacts', '/contacts/imports/{id}', params] as const
}

export function getContactsImportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.imports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.imports>[0],
  options?: Parameters<ReturnType<typeof client.contacts.imports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts.imports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsImportsIdQueryKey>
  >({
    queryKey: getContactsImportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts
        .imports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.contacts.imports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.imports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsImportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsImportsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsImportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.imports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.imports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.imports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsImportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsImportsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactsIdQueryKey(params: Parameters<typeof client.contacts>[0]) {
  return ['contacts', '/contacts/{id}', params] as const
}

export function getContactsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsIdQueryKey>
  >({
    queryKey: getContactsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.contacts>[0]) {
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
      const { data, error } = await client.contacts(params).delete(body, options)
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
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.contacts>[0]) {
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
      const { data, error } = await client.contacts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchContactsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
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

export function getBroadcastsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.broadcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.broadcasts.get>>['error'], null>,
>(options?: Parameters<typeof client.broadcasts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.broadcasts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBroadcastsQueryKey>
  >({
    queryKey: getBroadcastsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.broadcasts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBroadcasts<
  TData = Extract<Awaited<ReturnType<typeof client.broadcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.broadcasts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.broadcasts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBroadcastsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.broadcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBroadcastsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBroadcasts<
  TData = Extract<Awaited<ReturnType<typeof client.broadcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.broadcasts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.broadcasts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBroadcastsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.broadcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBroadcastsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.broadcasts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.broadcasts.post>[0]
          options?: Parameters<typeof client.broadcasts.post>[1]
        },
        TOnMutateResult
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

export function getBroadcastsIdQueryKey(params: Parameters<typeof client.broadcasts>[0]) {
  return ['broadcasts', '/broadcasts/{id}', params] as const
}

export function getBroadcastsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.broadcasts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.broadcasts>[0],
  options?: Parameters<ReturnType<typeof client.broadcasts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.broadcasts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBroadcastsIdQueryKey>
  >({
    queryKey: getBroadcastsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .broadcasts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBroadcastsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.broadcasts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.broadcasts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.broadcasts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBroadcastsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.broadcasts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBroadcastsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBroadcastsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.broadcasts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.broadcasts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.broadcasts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBroadcastsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.broadcasts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBroadcastsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.broadcasts>[0]) {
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
      const { data, error } = await client.broadcasts(params).delete(body, options)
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
  params: Parameters<typeof client.broadcasts>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.broadcasts>[0]) {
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
      const { data, error } = await client.broadcasts(params).patch(body, options)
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
  params: Parameters<typeof client.broadcasts>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.broadcasts>[0]) {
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
      const { data, error } = await client.broadcasts(params).send.post(body, options)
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
  params: Parameters<typeof client.broadcasts>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.broadcasts>[0]) {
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
      const { data, error } = await client.broadcasts(params).cancel.post(body, options)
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
  params: Parameters<typeof client.broadcasts>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.broadcasts>[0]) {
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
      const { data, error } = await client.broadcasts(params).duplicate.post(body, options)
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
  params: Parameters<typeof client.broadcasts>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.broadcasts>[0],
  options: Parameters<ReturnType<typeof client.broadcasts>['recipients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['broadcasts', '/broadcasts/{id}/recipients', params, keyArgs] as const
}

export function getBroadcastsIdRecipientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['recipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.broadcasts>[0],
  options: Parameters<ReturnType<typeof client.broadcasts>['recipients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.broadcasts>['recipients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBroadcastsIdRecipientsQueryKey>
  >({
    queryKey: getBroadcastsIdRecipientsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .broadcasts(params)
        .recipients.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.broadcasts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.broadcasts>['recipients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBroadcastsIdRecipientsQueryKey>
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
      ...getBroadcastsIdRecipientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBroadcastsIdRecipients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['recipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.broadcasts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.broadcasts>['recipients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBroadcastsIdRecipientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.broadcasts>['recipients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBroadcastsIdRecipientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBroadcastsIdClickedLinksQueryKey(
  params: Parameters<typeof client.broadcasts>[0],
  options?: Parameters<ReturnType<typeof client.broadcasts>['clicked-links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['broadcasts', '/broadcasts/{id}/clicked-links', params, keyArgs] as const
}

export function getBroadcastsIdClickedLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['clicked-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['clicked-links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.broadcasts>[0],
  options?: Parameters<ReturnType<typeof client.broadcasts>['clicked-links']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.broadcasts>['clicked-links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBroadcastsIdClickedLinksQueryKey>
  >({
    queryKey: getBroadcastsIdClickedLinksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .broadcasts(params)
        ['clicked-links'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.broadcasts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.broadcasts>['clicked-links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBroadcastsIdClickedLinksQueryKey>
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
      ...getBroadcastsIdClickedLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBroadcastsIdClickedLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['clicked-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcasts>['clicked-links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.broadcasts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.broadcasts>['clicked-links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBroadcastsIdClickedLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.broadcasts>['clicked-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBroadcastsIdClickedLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWebhooksQueryKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksQueryKey>
  >({
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.post>[0]
          options?: Parameters<typeof client.webhooks.post>[1]
        },
        TOnMutateResult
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

export function getWebhooksWebhookIdQueryKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{webhook_id}', params] as const
}

export function getWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksWebhookIdQueryKey>
  >({
    queryKey: getWebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.webhooks>[0]) {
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
      const { data, error } = await client.webhooks(params).delete(body, options)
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
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.webhooks>[0]) {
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
      const { data, error } = await client.webhooks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.webhooks>[0]) {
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
        .webhooks(params)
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
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{webhook_id}/events', params, keyArgs] as const
}

export function getWebhooksWebhookIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksWebhookIdEventsQueryKey>
  >({
    queryKey: getWebhooksWebhookIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdEventsQueryKey>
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
      ...getWebhooksWebhookIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWebhooksWebhookIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWebhooksWebhookIdEventsEventIdQueryKey(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['events']>[0],
) {
  return ['webhooks', '/webhooks/{webhook_id}/events/{event_id}', params, params2] as const
}

export function getWebhooksWebhookIdEventsEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['events']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksWebhookIdEventsEventIdQueryKey>
  >({
    queryKey: getWebhooksWebhookIdEventsEventIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .events(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['events']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdEventsEventIdQueryKey>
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
      ...getWebhooksWebhookIdEventsEventIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookIdEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['events']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>['events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWebhooksWebhookIdEventsEventIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['events']>[0],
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
        .webhooks(params)
        .events(params2)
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
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['events']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['events']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.webhooks>['events']>['attempts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webhooks',
    '/webhooks/{webhook_id}/events/{event_id}/attempts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getWebhooksWebhookIdEventsEventIdAttemptsQueryOptions<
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
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['events']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.webhooks>['events']>['attempts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['attempts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksWebhookIdEventsEventIdAttemptsQueryKey>
  >({
    queryKey: getWebhooksWebhookIdEventsEventIdAttemptsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .events(params2)
        .attempts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['events']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['attempts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdEventsEventIdAttemptsQueryKey>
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
      ...getWebhooksWebhookIdEventsEventIdAttemptsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookIdEventsEventIdAttempts<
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
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['events']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.webhooks>['events']>['attempts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdEventsEventIdAttemptsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWebhooksWebhookIdEventsEventIdAttemptsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSegmentsQueryKey(options?: Parameters<typeof client.segments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['segments', '/segments', keyArgs] as const
}

export function getSegmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.get>>['error'], null>,
>(options?: Parameters<typeof client.segments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSegmentsQueryKey>
  >({
    queryKey: getSegmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSegments<
  TData = Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSegmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSegments<
  TData = Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSegmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.segments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.segments.post>[0]
          options?: Parameters<typeof client.segments.post>[1]
        },
        TOnMutateResult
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

export function getSegmentsIdQueryKey(params: Parameters<typeof client.segments>[0]) {
  return ['segments', '/segments/{id}', params] as const
}

export function getSegmentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.segments>[0],
  options?: Parameters<ReturnType<typeof client.segments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSegmentsIdQueryKey>
  >({
    queryKey: getSegmentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .segments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSegmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.segments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSegmentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSegmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.segments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSegmentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.segments>[0]) {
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
      const { data, error } = await client.segments(params).delete(body, options)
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
  params: Parameters<typeof client.segments>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.segments>[0]) {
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
      const { data, error } = await client.segments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSegmentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.segments>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.segments>[0],
  options?: Parameters<ReturnType<typeof client.segments>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['segments', '/segments/{id}/contacts', params, keyArgs] as const
}

export function getSegmentsIdContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.segments>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.segments>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.segments>[0],
  options?: Parameters<ReturnType<typeof client.segments>['contacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.segments>['contacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSegmentsIdContactsQueryKey>
  >({
    queryKey: getSegmentsIdContactsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .segments(params)
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.segments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.segments>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.segments>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSegmentsIdContactsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSegmentsIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.segments>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.segments>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.segments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.segments>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.segments>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSegmentsIdContactsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTopicsQueryKey(options?: Parameters<typeof client.topics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['topics', '/topics', keyArgs] as const
}

export function getTopicsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topics.get>>['error'], null>,
>(options?: Parameters<typeof client.topics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopicsQueryKey>
  >({
    queryKey: getTopicsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.topics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTopics<
  TData = Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTopics<
  TData = Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.topics.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.topics.post>[0]
          options?: Parameters<typeof client.topics.post>[1]
        },
        TOnMutateResult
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

export function getTopicsIdQueryKey(params: Parameters<typeof client.topics>[0]) {
  return ['topics', '/topics/{id}', params] as const
}

export function getTopicsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.topics>[0],
  options?: Parameters<ReturnType<typeof client.topics>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopicsIdQueryKey>
  >({
    queryKey: getTopicsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .topics(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTopicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.topics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.topics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTopicsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTopicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.topics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.topics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTopicsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteTopicsIdMutationKey() {
  return ['topics', '/topics/{id}', 'DELETE'] as const
}

export function getDeleteTopicsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.topics>[0]) {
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
      const { data, error } = await client.topics(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTopicsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.topics>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.topics>[0]) {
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
      const { data, error } = await client.topics(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTopicsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.topics>[0],
  options?: {
    mutation?: Omit<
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

export function getContactPropertiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['contact-properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['contact-properties']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['contact-properties']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['contact-properties']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactPropertiesQueryKey>
  >({
    queryKey: getContactPropertiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['contact-properties'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['contact-properties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['contact-properties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactPropertiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactProperties<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['contact-properties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['contact-properties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactPropertiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<(typeof client)['contact-properties']>[0],
) {
  return ['contact-properties', '/contact-properties/{id}', params] as const
}

export function getContactPropertiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-properties']>[0],
  options?: Parameters<ReturnType<(typeof client)['contact-properties']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactPropertiesIdQueryKey>
  >({
    queryKey: getContactPropertiesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['contact-properties'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client)['contact-properties']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactPropertiesIdQueryKey>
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
      ...getContactPropertiesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactPropertiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-properties']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['contact-properties']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactPropertiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['contact-properties']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactPropertiesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<(typeof client)['contact-properties']>[0]) {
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
      const { data, error } = await client['contact-properties'](params).delete(body, options)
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
  params: Parameters<(typeof client)['contact-properties']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<(typeof client)['contact-properties']>[0]) {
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
      const { data, error } = await client['contact-properties'](params).patch(body, options)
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
  params: Parameters<(typeof client)['contact-properties']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['segments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{contact_id}/segments', params, keyArgs] as const
}

export function getContactsContactIdSegmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['segments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIdSegmentsQueryKey>
  >({
    queryKey: getContactsContactIdSegmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .segments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdSegmentsQueryKey>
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
      ...getContactsContactIdSegmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsContactIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsContactIdSegmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>['segments']>[0],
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
      const { data, error } = await client.contacts(params).segments(params2).post(body, options)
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
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>['segments']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>['segments']>[0],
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
      const { data, error } = await client.contacts(params).segments(params2).delete(body, options)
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
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>['segments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>['segments']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.contacts>['segments']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.contacts>['segments']>['delete']
          >[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{contact_id}/topics', params, keyArgs] as const
}

export function getContactsContactIdTopicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['topics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIdTopicsQueryKey>
  >({
    queryKey: getContactsContactIdTopicsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .topics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdTopicsQueryKey>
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
      ...getContactsContactIdTopicsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsContactIdTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsContactIdTopicsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.contacts>[0]) {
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
      const { data, error } = await client.contacts(params).topics.patch(body, options)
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
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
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

export function getLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsQueryKey>
  >({
    queryKey: getLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsLogIdQueryKey(params: Parameters<typeof client.logs>[0]) {
  return ['logs', '/logs/{log_id}', params] as const
}

export function getLogsLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsLogIdQueryKey>
  >({
    queryKey: getLogsLogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLogsLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsLogIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsLogIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAutomationsQueryKey(options?: Parameters<typeof client.automations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automations', '/automations', keyArgs] as const
}

export function getAutomationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.automations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automations.get>>['error'], null>,
>(options?: Parameters<typeof client.automations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.automations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationsQueryKey>
  >({
    queryKey: getAutomationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAutomations<
  TData = Extract<Awaited<ReturnType<typeof client.automations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.automations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAutomationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAutomations<
  TData = Extract<Awaited<ReturnType<typeof client.automations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.automations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAutomationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.automations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.automations.post>[0]
          options?: Parameters<typeof client.automations.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.automations>[0],
) {
  return ['automations', '/automations/{automation_id}', params] as const
}

export function getAutomationsAutomationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations>[0],
  options?: Parameters<ReturnType<typeof client.automations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationsAutomationIdQueryKey>
  >({
    queryKey: getAutomationsAutomationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .automations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.automations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationsAutomationIdQueryKey>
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
      ...getAutomationsAutomationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationsAutomationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationsAutomationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationsAutomationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.automations>[0]) {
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
      const { data, error } = await client.automations(params).delete(body, options)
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
  params: Parameters<typeof client.automations>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.automations>[0]) {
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
      const { data, error } = await client.automations(params).patch(body, options)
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
  params: Parameters<typeof client.automations>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.automations>[0]) {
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
      const { data, error } = await client.automations(params).duplicate.post(body, options)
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
  params: Parameters<typeof client.automations>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.automations>[0]) {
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
      const { data, error } = await client.automations(params).stop.post(body, options)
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
  params: Parameters<typeof client.automations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.automations>[0],
  options?: Parameters<ReturnType<typeof client.automations>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automations', '/automations/{automation_id}/runs', params, keyArgs] as const
}

export function getAutomationsAutomationIdRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations>[0],
  options?: Parameters<ReturnType<typeof client.automations>['runs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations>['runs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationsAutomationIdRunsQueryKey>
  >({
    queryKey: getAutomationsAutomationIdRunsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .automations(params)
        .runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.automations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.automations>['runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationsAutomationIdRunsQueryKey>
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
      ...getAutomationsAutomationIdRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationsAutomationIdRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.automations>['runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationsAutomationIdRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automations>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationsAutomationIdRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAutomationsAutomationIdRunsRunIdQueryKey(
  params: Parameters<typeof client.automations>[0],
  params2: Parameters<ReturnType<typeof client.automations>['runs']>[0],
) {
  return ['automations', '/automations/{automation_id}/runs/{run_id}', params, params2] as const
}

export function getAutomationsAutomationIdRunsRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations>[0],
  params2: Parameters<ReturnType<typeof client.automations>['runs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationsAutomationIdRunsRunIdQueryKey>
  >({
    queryKey: getAutomationsAutomationIdRunsRunIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .automations(params)
        .runs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.automations>[0],
  params2: Parameters<ReturnType<typeof client.automations>['runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationsAutomationIdRunsRunIdQueryKey>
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
      ...getAutomationsAutomationIdRunsRunIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationsAutomationIdRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations>[0],
  params2: Parameters<ReturnType<typeof client.automations>['runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationsAutomationIdRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.automations>['runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationsAutomationIdRunsRunIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.automations>[0],
  params2: Parameters<ReturnType<typeof client.automations>['runs']>[0],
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
        .automations(params)
        .runs(params2)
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
  params: Parameters<typeof client.automations>[0],
  params2: Parameters<ReturnType<typeof client.automations>['runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.post>[0]
          options?: Parameters<typeof client.events.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.send.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.send.post>[0]
          options?: Parameters<typeof client.events.send.post>[1]
        },
        TOnMutateResult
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

export function getEventsIdentifierQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{identifier}', params] as const
}

export function getEventsIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsIdentifierQueryKey>
  >({
    queryKey: getEventsIdentifierQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsIdentifierQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsIdentifierQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteEventsIdentifierMutationKey() {
  return ['events', '/events/{identifier}', 'DELETE'] as const
}

export function getDeleteEventsIdentifierMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events>[0]) {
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
      const { data, error } = await client.events(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEventsIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.events>[0]) {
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
      const { data, error } = await client.events(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEventsIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    mutation?: Omit<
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

export function getSuppressionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.suppressions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppressions.get>>['error'], null>,
>(options?: Parameters<typeof client.suppressions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.suppressions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSuppressionsQueryKey>
  >({
    queryKey: getSuppressionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suppressions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuppressions<
  TData = Extract<Awaited<ReturnType<typeof client.suppressions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppressions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suppressions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suppressions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSuppressionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuppressions<
  TData = Extract<Awaited<ReturnType<typeof client.suppressions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppressions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suppressions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suppressions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSuppressionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.suppressions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.suppressions.post>[0]
          options?: Parameters<typeof client.suppressions.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.suppressions>[0],
) {
  return ['suppressions', '/suppressions/{suppression}', params] as const
}

export function getSuppressionsSuppressionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppressions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppressions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppressions>[0],
  options?: Parameters<ReturnType<typeof client.suppressions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suppressions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuppressionsSuppressionQueryKey>
  >({
    queryKey: getSuppressionsSuppressionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .suppressions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.suppressions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppressions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionsSuppressionQueryKey>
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
      ...getSuppressionsSuppressionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuppressionsSuppression<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppressions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppressions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppressions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppressions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionsSuppressionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suppressions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSuppressionsSuppressionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.suppressions>[0]) {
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
      const { data, error } = await client.suppressions(params).delete(body, options)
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
  params: Parameters<typeof client.suppressions>[0],
  options?: {
    mutation?: Omit<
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

export function getUsageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage.get>>['error'], null>,
>(options?: Parameters<typeof client.usage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsageQueryKey>
  >({
    queryKey: getUsageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsage<
  TData = Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsage<
  TData = Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInboxesQueryKey(options?: Parameters<typeof client.inboxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inboxes', '/inboxes', keyArgs] as const
}

export function getInboxesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inboxes.get>>['error'], null>,
>(options?: Parameters<typeof client.inboxes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesQueryKey>
  >({
    queryKey: getInboxesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInboxes<
  TData = Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inboxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inboxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInboxesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInboxes<
  TData = Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inboxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inboxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInboxesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.inboxes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.inboxes.post>[0]
          options?: Parameters<typeof client.inboxes.post>[1]
        },
        TOnMutateResult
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

export function getInboxesInboxIdQueryKey(params: Parameters<typeof client.inboxes>[0]) {
  return ['inboxes', '/inboxes/{inbox_id}', params] as const
}

export function getInboxesInboxIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdQueryKey>
  >({
    queryKey: getInboxesInboxIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInboxesInboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInboxesInboxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInboxesInboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInboxesInboxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteInboxesInboxIdMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}', 'DELETE'] as const
}

export function getDeleteInboxesInboxIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.inboxes>[0]) {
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
      const { data, error } = await client.inboxes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInboxesInboxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.inboxes>[0]) {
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
      const { data, error } = await client.inboxes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInboxesInboxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    mutation?: Omit<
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

export function getInboxesInboxIdAgentQueryKey(params: Parameters<typeof client.inboxes>[0]) {
  return ['inboxes', '/inboxes/{inbox_id}/agent', params] as const
}

export function getInboxesInboxIdAgentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['agent']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdAgentQueryKey>
  >({
    queryKey: getInboxesInboxIdAgentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .agent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdAgentQueryKey>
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
      ...getInboxesInboxIdAgentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboxesInboxIdAgent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['agent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdAgentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['agent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboxesInboxIdAgentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.inboxes>[0]) {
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
      const { data, error } = await client.inboxes(params).agent.patch(body, options)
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
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    mutation?: Omit<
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

export function getInboxesInboxIdLabelsQueryKey(params: Parameters<typeof client.inboxes>[0]) {
  return ['inboxes', '/inboxes/{inbox_id}/labels', params] as const
}

export function getInboxesInboxIdLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdLabelsQueryKey>
  >({
    queryKey: getInboxesInboxIdLabelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdLabelsQueryKey>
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
      ...getInboxesInboxIdLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboxesInboxIdLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboxesInboxIdLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.inboxes>[0]) {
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
      const { data, error } = await client.inboxes(params).labels.post(body, options)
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
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['labels']>[0],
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
      const { data, error } = await client.inboxes(params).labels(params2).delete(body, options)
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['labels']>[0],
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
      const { data, error } = await client.inboxes(params).labels(params2).patch(body, options)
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['threads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inboxes', '/inboxes/{inbox_id}/threads', params, keyArgs] as const
}

export function getInboxesInboxIdThreadsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['threads']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdThreadsQueryKey>
  >({
    queryKey: getInboxesInboxIdThreadsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .threads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdThreadsQueryKey>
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
      ...getInboxesInboxIdThreadsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboxesInboxIdThreads<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdThreadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['threads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboxesInboxIdThreadsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInboxesInboxIdThreadsSearchQueryKey(
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['threads']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inboxes', '/inboxes/{inbox_id}/threads/search', params, keyArgs] as const
}

export function getInboxesInboxIdThreadsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['threads']['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdThreadsSearchQueryKey>
  >({
    queryKey: getInboxesInboxIdThreadsSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .threads.search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdThreadsSearchQueryKey>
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
      ...getInboxesInboxIdThreadsSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboxesInboxIdThreadsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['threads']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdThreadsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['threads']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboxesInboxIdThreadsSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInboxesInboxIdThreadsThreadIdQueryKey(
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
) {
  return ['inboxes', '/inboxes/{inbox_id}/threads/{thread_id}', params, params2] as const
}

export function getInboxesInboxIdThreadsThreadIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdThreadsThreadIdQueryKey>
  >({
    queryKey: getInboxesInboxIdThreadsThreadIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .threads(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdThreadsThreadIdQueryKey>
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
      ...getInboxesInboxIdThreadsThreadIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboxesInboxIdThreadsThreadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdThreadsThreadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboxesInboxIdThreadsThreadIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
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
      const { data, error } = await client.inboxes(params).threads(params2).delete(body, options)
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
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
      const { data, error } = await client.inboxes(params).threads(params2).patch(body, options)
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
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
        .inboxes(params)
        .threads(params2)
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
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
        .inboxes(params)
        .threads(params2)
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']>[0],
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
        .inboxes(params)
        .threads(params2)
        .labels(params3)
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']>[0],
  options?: {
    mutation?: Omit<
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
            ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['labels']>['delete']
          >[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'inboxes',
    '/inboxes/{inbox_id}/threads/{thread_id}/emails',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getInboxesInboxIdThreadsThreadIdEmailsQueryOptions<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdThreadsThreadIdEmailsQueryKey>
  >({
    queryKey: getInboxesInboxIdThreadsThreadIdEmailsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .threads(params2)
        .emails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdThreadsThreadIdEmailsQueryKey>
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
      ...getInboxesInboxIdThreadsThreadIdEmailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboxesInboxIdThreadsThreadIdEmails<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdThreadsThreadIdEmailsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getInboxesInboxIdThreadsThreadIdEmailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInboxesInboxIdThreadsThreadIdEmailsEmailIdQueryKey(
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0],
) {
  return [
    'inboxes',
    '/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getInboxesInboxIdThreadsThreadIdEmailsEmailIdQueryOptions<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdThreadsThreadIdEmailsEmailIdQueryKey>
  >({
    queryKey: getInboxesInboxIdThreadsThreadIdEmailsEmailIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .threads(params2)
        .emails(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdThreadsThreadIdEmailsEmailIdQueryKey>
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
      ...getInboxesInboxIdThreadsThreadIdEmailsEmailIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboxesInboxIdThreadsThreadIdEmailsEmailId<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdThreadsThreadIdEmailsEmailIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getInboxesInboxIdThreadsThreadIdEmailsEmailIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0],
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
        .inboxes(params)
        .threads(params2)
        .emails(params3)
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0],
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
        .inboxes(params)
        .threads(params2)
        .emails(params3)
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['threads']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.inboxes>['threads']>['emails']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['drafts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inboxes', '/inboxes/{inbox_id}/drafts', params, keyArgs] as const
}

export function getInboxesInboxIdDraftsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['drafts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdDraftsQueryKey>
  >({
    queryKey: getInboxesInboxIdDraftsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .drafts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdDraftsQueryKey>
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
      ...getInboxesInboxIdDraftsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboxesInboxIdDrafts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['drafts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdDraftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['drafts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboxesInboxIdDraftsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.inboxes>[0]) {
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
      const { data, error } = await client.inboxes(params).drafts.post(body, options)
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
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['drafts']>[0],
) {
  return ['inboxes', '/inboxes/{inbox_id}/drafts/{draft_id}', params, params2] as const
}

export function getInboxesInboxIdDraftsDraftIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['drafts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdDraftsDraftIdQueryKey>
  >({
    queryKey: getInboxesInboxIdDraftsDraftIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .drafts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['drafts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdDraftsDraftIdQueryKey>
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
      ...getInboxesInboxIdDraftsDraftIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboxesInboxIdDraftsDraftId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['drafts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdDraftsDraftIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.inboxes>['drafts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboxesInboxIdDraftsDraftIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['drafts']>[0],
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
      const { data, error } = await client.inboxes(params).drafts(params2).delete(body, options)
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['drafts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['drafts']>[0],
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
      const { data, error } = await client.inboxes(params).drafts(params2).patch(body, options)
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['drafts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['drafts']>[0],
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
      const { data, error } = await client.inboxes(params).drafts(params2).send.post(body, options)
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
  params: Parameters<typeof client.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.inboxes>['drafts']>[0],
  options?: {
    mutation?: Omit<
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
