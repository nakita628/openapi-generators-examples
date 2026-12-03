import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getOauthKey() {
  return ['oauth'] as const
}

export function getPostOauth202609TokenMutationKey() {
  return ['oauth', '/oauth/2026-09/token', 'POST'] as const
}

export function getPostOauth202609TokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth)['2026-09']['token']['post']>[0]
      options?: Parameters<(typeof client.oauth)['2026-09']['token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth202609TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth['2026-09'].token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauth202609Token<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.oauth)['2026-09']['token']['post']>[0]
            options?: Parameters<(typeof client.oauth)['2026-09']['token']['post']>[1]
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
    const mutationDefaults = getPostOauth202609TokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauth202609TokenIntrospectMutationKey() {
  return ['oauth', '/oauth/2026-09/token/introspect', 'POST'] as const
}

export function getPostOauth202609TokenIntrospectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['introspect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['introspect']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth)['2026-09']['token']['introspect']['post']>[0]
      options?: Parameters<(typeof client.oauth)['2026-09']['token']['introspect']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth202609TokenIntrospectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth['2026-09'].token.introspect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauth202609TokenIntrospect<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['introspect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['introspect']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.oauth)['2026-09']['token']['introspect']['post']>[0]
            options?: Parameters<(typeof client.oauth)['2026-09']['token']['introspect']['post']>[1]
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
    const mutationDefaults = getPostOauth202609TokenIntrospectMutationOptions<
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

export function getPostOauth202609TokenRevokeMutationKey() {
  return ['oauth', '/oauth/2026-09/token/revoke', 'POST'] as const
}

export function getPostOauth202609TokenRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth)['2026-09']['token']['revoke']['post']>[0]
      options?: Parameters<(typeof client.oauth)['2026-09']['token']['revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth202609TokenRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth['2026-09'].token.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauth202609TokenRevoke<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['revoke']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.oauth)['2026-09']['token']['revoke']['post']>[0]
            options?: Parameters<(typeof client.oauth)['2026-09']['token']['revoke']['post']>[1]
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
    const mutationDefaults = getPostOauth202609TokenRevokeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
