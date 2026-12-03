import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getIndexPhpAppsOauth2AuthorizeQueryKey(
  options: Parameters<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/apps/oauth2/authorize', keyArgs] as const
}

export function getIndexPhpAppsOauth2AuthorizeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpAppsOauth2AuthorizeQueryKey>
  >({
    queryKey: getIndexPhpAppsOauth2AuthorizeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].apps.oauth2.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpAppsOauth2Authorize<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpAppsOauth2AuthorizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getIndexPhpAppsOauth2AuthorizeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostIndexPhpAppsOauth2ApiV1TokenMutationKey() {
  return ['index.php', '/index.php/apps/oauth2/api/v1/token', 'POST'] as const
}

export function getPostIndexPhpAppsOauth2ApiV1TokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']
      >[0]
      options?: Parameters<
        (typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexPhpAppsOauth2ApiV1TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['index.php'].apps.oauth2.api.v1.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIndexPhpAppsOauth2ApiV1Token<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']
            >[0]
            options?: Parameters<
              (typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']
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
    const mutationDefaults = getPostIndexPhpAppsOauth2ApiV1TokenMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
