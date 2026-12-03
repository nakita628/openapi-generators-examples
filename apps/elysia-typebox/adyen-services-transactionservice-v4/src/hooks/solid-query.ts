import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getDisputesKey() {
  return ['disputes'] as const
}

export function getDisputesQueryKey(options?: Parameters<typeof client.disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['disputes', '/disputes', keyArgs] as const
}

export function getDisputesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.disputes.get>>['error'], null>,
>(options?: Parameters<typeof client.disputes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.disputes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDisputesQueryKey>
  >({
    queryKey: getDisputesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.disputes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDisputes<
  TData = Extract<Awaited<ReturnType<typeof client.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.disputes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.disputes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDisputesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.disputes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDisputesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDisputesMutationKey() {
  return ['disputes', '/disputes', 'POST'] as const
}

export function getPostDisputesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.disputes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.disputes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.disputes.post>[0]
      options?: Parameters<typeof client.disputes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisputesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disputes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDisputes<
  TError = Exclude<Awaited<ReturnType<typeof client.disputes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.disputes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.disputes.post>[0]
            options?: Parameters<typeof client.disputes.post>[1]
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
    const mutationDefaults = getPostDisputesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDisputesDisputeIdAttachmentsQueryKey(
  params: Parameters<typeof client.disputes>[0],
) {
  return ['disputes', '/disputes/{disputeId}/attachments', params] as const
}

export function getDisputesDisputeIdAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disputes>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.disputes>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.disputes>[0],
  options?: Parameters<ReturnType<typeof client.disputes>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.disputes>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDisputesDisputeIdAttachmentsQueryKey>
  >({
    queryKey: getDisputesDisputeIdAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .disputes(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDisputesDisputeIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disputes>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.disputes>['attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.disputes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.disputes>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDisputesDisputeIdAttachmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.disputes>['attachments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDisputesDisputeIdAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostDisputesDisputeIdAttachmentsMutationKey() {
  return ['disputes', '/disputes/{disputeId}/attachments', 'POST'] as const
}

export function getPostDisputesDisputeIdAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.disputes>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.disputes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.disputes>['attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.disputes>['attachments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.disputes>['attachments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisputesDisputeIdAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disputes(params).attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDisputesDisputeIdAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.disputes>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.disputes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.disputes>['attachments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.disputes>['attachments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.disputes>['attachments']['post']>[1]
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
    const mutationDefaults = getPostDisputesDisputeIdAttachmentsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDisputesDisputeIdAttachmentsAttachmentIdQueryKey(
  params: Parameters<typeof client.disputes>[0],
  params2: Parameters<ReturnType<typeof client.disputes>['attachments']>[0],
) {
  return ['disputes', '/disputes/{disputeId}/attachments/{attachmentId}', params, params2] as const
}

export function getDisputesDisputeIdAttachmentsAttachmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.disputes>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.disputes>['attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.disputes>[0],
  params2: Parameters<ReturnType<typeof client.disputes>['attachments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.disputes>['attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.disputes>['attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDisputesDisputeIdAttachmentsAttachmentIdQueryKey>
  >({
    queryKey: getDisputesDisputeIdAttachmentsAttachmentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .disputes(params)
        .attachments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDisputesDisputeIdAttachmentsAttachmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.disputes>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.disputes>['attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.disputes>[0],
  params2: () => Parameters<ReturnType<typeof client.disputes>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.disputes>['attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDisputesDisputeIdAttachmentsAttachmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.disputes>['attachments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDisputesDisputeIdAttachmentsAttachmentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteDisputesDisputeIdAttachmentsAttachmentIdMutationKey() {
  return ['disputes', '/disputes/{disputeId}/attachments/{attachmentId}', 'DELETE'] as const
}

export function getDeleteDisputesDisputeIdAttachmentsAttachmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.disputes>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.disputes>[0],
  params2: Parameters<ReturnType<typeof client.disputes>['attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.disputes>['attachments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.disputes>['attachments']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.disputes>['attachments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDisputesDisputeIdAttachmentsAttachmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .disputes(params)
        .attachments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDisputesDisputeIdAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.disputes>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.disputes>[0],
  params2: () => Parameters<ReturnType<typeof client.disputes>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.disputes>['attachments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.disputes>['attachments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.disputes>['attachments']>['delete']
            >[1]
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
    const mutationDefaults = getDeleteDisputesDisputeIdAttachmentsAttachmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDisputesIdQueryKey(params: Parameters<typeof client.disputes>[0]) {
  return ['disputes', '/disputes/{id}', params] as const
}

export function getDisputesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disputes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.disputes>[0],
  options?: Parameters<ReturnType<typeof client.disputes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.disputes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDisputesIdQueryKey>
  >({
    queryKey: getDisputesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .disputes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDisputesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disputes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.disputes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.disputes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDisputesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.disputes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDisputesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchDisputesIdMutationKey() {
  return ['disputes', '/disputes/{id}', 'PATCH'] as const
}

export function getPatchDisputesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disputes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.disputes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.disputes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.disputes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.disputes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDisputesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disputes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchDisputesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disputes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.disputes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.disputes>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.disputes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.disputes>['patch']>[1]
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
    const mutationDefaults = getPatchDisputesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
