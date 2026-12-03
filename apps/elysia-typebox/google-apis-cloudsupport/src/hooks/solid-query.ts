import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV2betaKey() {
  return ['v2beta'] as const
}

export function getV2betaCaseClassificationsSearchQueryKey(
  options?: Parameters<(typeof client.v2beta)['caseClassifications:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/caseClassifications:search', keyArgs] as const
}

export function getV2betaCaseClassificationsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2beta)['caseClassifications:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2beta)['caseClassifications:search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2beta)['caseClassifications:search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2beta)['caseClassifications:search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaCaseClassificationsSearchQueryKey>
  >({
    queryKey: getV2betaCaseClassificationsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta['caseClassifications:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaCaseClassificationsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2beta)['caseClassifications:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2beta)['caseClassifications:search']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2beta)['caseClassifications:search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaCaseClassificationsSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2beta)['caseClassifications:search']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2betaCaseClassificationsSearchQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2betaCasesSearchQueryKey(
  options?: Parameters<(typeof client.v2beta)['cases:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/cases:search', keyArgs] as const
}

export function getV2betaCasesSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2beta)['cases:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2beta)['cases:search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2beta)['cases:search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2beta)['cases:search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaCasesSearchQueryKey>
  >({
    queryKey: getV2betaCasesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta['cases:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaCasesSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2beta)['cases:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2beta)['cases:search']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2beta)['cases:search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaCasesSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2beta)['cases:search']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2betaCasesSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2betaNameQueryKey(params: Parameters<typeof client.v2beta>[0]) {
  return ['v2beta', '/v2beta/{name}', params] as const
}

export function getV2betaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaNameQueryKey>
  >({
    queryKey: getV2betaNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2betaNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchV2betaNameMutationKey() {
  return ['v2beta', '/v2beta/{name}', 'PATCH'] as const
}

export function getPatchV2betaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2betaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV2betaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta>['patch']>[1]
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
    const mutationDefaults = getPatchV2betaNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2betaParentAttachmentsQueryKey(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/{parent}/attachments', params, keyArgs] as const
}

export function getV2betaParentAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaParentAttachmentsQueryKey>
  >({
    queryKey: getV2betaParentAttachmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaParentAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaParentAttachmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['attachments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2betaParentAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV2betaParentAttachmentsMutationKey() {
  return ['v2beta', '/v2beta/{parent}/attachments', 'POST'] as const
}

export function getPostV2betaParentAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['attachments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['attachments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2betaParentAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta(params).attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2betaParentAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['attachments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta>['attachments']['post']>[1]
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
    const mutationDefaults = getPostV2betaParentAttachmentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2betaParentCasesQueryKey(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/{parent}/cases', params, keyArgs] as const
}

export function getV2betaParentCasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['cases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaParentCasesQueryKey>
  >({
    queryKey: getV2betaParentCasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta(params)
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaParentCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaParentCasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['cases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2betaParentCasesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV2betaParentCasesMutationKey() {
  return ['v2beta', '/v2beta/{parent}/cases', 'POST'] as const
}

export function getPostV2betaParentCasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['cases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['cases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2betaParentCasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta(params).cases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2betaParentCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['cases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta>['cases']['post']>[1]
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
    const mutationDefaults = getPostV2betaParentCasesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2betaParentCommentsQueryKey(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/{parent}/comments', params, keyArgs] as const
}

export function getV2betaParentCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaParentCommentsQueryKey>
  >({
    queryKey: getV2betaParentCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaParentComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaParentCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2betaParentCommentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV2betaParentCommentsMutationKey() {
  return ['v2beta', '/v2beta/{parent}/comments', 'POST'] as const
}

export function getPostV2betaParentCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2betaParentCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2betaParentComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta>['comments']['post']>[1]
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
    const mutationDefaults = getPostV2betaParentCommentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
