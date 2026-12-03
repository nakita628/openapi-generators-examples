import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function getIndexPhpAppsOauth2AuthorizeQueryOptions(
  options: Parameters<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>[0],
) {
  return {
    queryKey: getIndexPhpAppsOauth2AuthorizeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].apps.oauth2.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAppsOauth2Authorize<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpAppsOauth2AuthorizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexPhpAppsOauth2AuthorizeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].apps.oauth2.authorize.get({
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

export function usePostIndexPhpAppsOauth2ApiV1Token<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexPhpAppsOauth2ApiV1TokenMutationOptions<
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
