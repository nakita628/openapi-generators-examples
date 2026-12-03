import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostOauth2V2Tokeninfo<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.v2.tokeninfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauth2V2TokeninfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOauth2V2UserinfoQueryKey() {
  return ['oauth2', '/oauth2/v2/userinfo'] as const
}

export function getOauth2V2UserinfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth2.v2.userinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.v2.userinfo.get>>['error'], null>,
>(options?: Parameters<typeof client.oauth2.v2.userinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.v2.userinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauth2V2UserinfoQueryKey>
  >({
    queryKey: getOauth2V2UserinfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth2.v2.userinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOauth2V2Userinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth2.v2.userinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.v2.userinfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth2.v2.userinfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOauth2V2UserinfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth2.v2.userinfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOauth2V2UserinfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserinfoV2MeQueryKey() {
  return ['userinfo', '/userinfo/v2/me'] as const
}

export function getUserinfoV2MeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.userinfo.v2.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.userinfo.v2.me.get>>['error'], null>,
>(options?: Parameters<typeof client.userinfo.v2.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.userinfo.v2.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserinfoV2MeQueryKey>
  >({
    queryKey: getUserinfoV2MeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.userinfo.v2.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserinfoV2Me<
  TData = Extract<Awaited<ReturnType<typeof client.userinfo.v2.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.userinfo.v2.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.userinfo.v2.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserinfoV2MeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.userinfo.v2.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserinfoV2MeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
