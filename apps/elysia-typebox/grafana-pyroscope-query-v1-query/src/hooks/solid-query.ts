import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getQueryV1QueryBackendServiceKey() {
  return ['query.v1.QueryBackendService'] as const
}

export function getQueryV1QueryFrontendServiceKey() {
  return ['query.v1.QueryFrontendService'] as const
}

export function getPostQueryV1QueryBackendServiceInvokeMutationKey() {
  return ['query.v1.QueryBackendService', '/query.v1.QueryBackendService/Invoke', 'POST'] as const
}

export function getPostQueryV1QueryBackendServiceInvokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>[0]
      options: Parameters<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryV1QueryBackendServiceInvokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['query.v1.QueryBackendService'].Invoke.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostQueryV1QueryBackendServiceInvoke<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>[0]
            options: Parameters<
              (typeof client)['query.v1.QueryBackendService']['Invoke']['post']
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
    const mutationDefaults = getPostQueryV1QueryBackendServiceInvokeMutationOptions<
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

export function getPostQueryV1QueryFrontendServiceQueryMutationKey() {
  return ['query.v1.QueryFrontendService', '/query.v1.QueryFrontendService/Query', 'POST'] as const
}

export function getPostQueryV1QueryFrontendServiceQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>[0]
      options: Parameters<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryV1QueryFrontendServiceQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['query.v1.QueryFrontendService'].Query.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostQueryV1QueryFrontendServiceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>[0]
            options: Parameters<
              (typeof client)['query.v1.QueryFrontendService']['Query']['post']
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
    const mutationDefaults = getPostQueryV1QueryFrontendServiceQueryMutationOptions<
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
