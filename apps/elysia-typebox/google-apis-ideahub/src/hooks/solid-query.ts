import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1alphaKey() {
  return ['v1alpha'] as const
}

export function getV1alphaIdeasQueryKey(options?: Parameters<typeof client.v1alpha.ideas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha', '/v1alpha/ideas', keyArgs] as const
}

export function getV1alphaIdeasQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1alpha.ideas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha.ideas.get>>['error'], null>,
>(options?: Parameters<typeof client.v1alpha.ideas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1alpha.ideas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1alphaIdeasQueryKey>
  >({
    queryKey: getV1alphaIdeasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1alpha.ideas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1alphaIdeas<
  TData = Extract<Awaited<ReturnType<typeof client.v1alpha.ideas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha.ideas.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1alpha.ideas.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1alphaIdeasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1alpha.ideas.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1alphaIdeasQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchV1alphaNameMutationKey() {
  return ['v1alpha', '/v1alpha/{name}', 'PATCH'] as const
}

export function getPatchV1alphaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1alphaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1alpha>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha>['patch']>[1]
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
    const mutationDefaults = getPatchV1alphaNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1alphaParentIdeaActivitiesMutationKey() {
  return ['v1alpha', '/v1alpha/{parent}/ideaActivities', 'POST'] as const
}

export function getPostV1alphaParentIdeaActivitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alphaParentIdeaActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha(params).ideaActivities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1alphaParentIdeaActivities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1alpha>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>[1]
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
    const mutationDefaults = getPostV1alphaParentIdeaActivitiesMutationOptions<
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

export function getV1alphaParentIdeasQueryKey(
  params: Parameters<typeof client.v1alpha>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha>['ideas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha', '/v1alpha/{parent}/ideas', params, keyArgs] as const
}

export function getV1alphaParentIdeasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha>['ideas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alphaParentIdeasQueryKey>
  >({
    queryKey: getV1alphaParentIdeasQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha(params)
        .ideas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1alphaParentIdeas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideas']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1alpha>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1alphaParentIdeasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha>['ideas']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1alphaParentIdeasQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1alphaParentLocalesQueryKey(
  params: Parameters<typeof client.v1alpha>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha>['locales']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha', '/v1alpha/{parent}/locales', params, keyArgs] as const
}

export function getV1alphaParentLocalesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['locales']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['locales']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha>['locales']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['locales']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alphaParentLocalesQueryKey>
  >({
    queryKey: getV1alphaParentLocalesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha(params)
        .locales.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1alphaParentLocales<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['locales']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['locales']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1alpha>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['locales']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1alphaParentLocalesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha>['locales']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1alphaParentLocalesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
