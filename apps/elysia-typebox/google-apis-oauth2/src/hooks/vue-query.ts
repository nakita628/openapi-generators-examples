import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getUserinfoKey() {
  return ['userinfo'] as const
}

export function getPostOauth2V2TokeninfoMutationKey() {
  return ['oauth2', '/oauth2/v2/tokeninfo', 'POST'] as const
}

export function getPostOauth2V2TokeninfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.v2.tokeninfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.v2.tokeninfo.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth2.v2.tokeninfo.post>[0]
      options?: Parameters<typeof client.oauth2.v2.tokeninfo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2V2TokeninfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.v2.tokeninfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth2V2Tokeninfo<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.v2.tokeninfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth2.v2.tokeninfo.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth2.v2.tokeninfo.post>[0]
            options?: Parameters<typeof client.oauth2.v2.tokeninfo.post>[1]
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
  const mutationDefaults = getPostOauth2V2TokeninfoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauth2V2UserinfoQueryKey() {
  return ['oauth2', '/oauth2/v2/userinfo'] as const
}

export function getOauth2V2UserinfoQueryOptions(
  options?: Parameters<typeof client.oauth2.v2.userinfo.get>[0],
) {
  return {
    queryKey: getOauth2V2UserinfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth2.v2.userinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauth2V2Userinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth2.v2.userinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.v2.userinfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth2.v2.userinfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.oauth2.v2.userinfo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauth2V2UserinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth2.v2.userinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauth2V2UserinfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth2.v2.userinfo.get({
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

export function getUserinfoV2MeQueryKey() {
  return ['userinfo', '/userinfo/v2/me'] as const
}

export function getUserinfoV2MeQueryOptions(
  options?: Parameters<typeof client.userinfo.v2.me.get>[0],
) {
  return {
    queryKey: getUserinfoV2MeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.userinfo.v2.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserinfoV2Me<
  TData = Extract<Awaited<ReturnType<typeof client.userinfo.v2.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.userinfo.v2.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.userinfo.v2.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.userinfo.v2.me.get>>, { error: null }>['data'],
          ReturnType<typeof getUserinfoV2MeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.userinfo.v2.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserinfoV2MeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.userinfo.v2.me.get({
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
