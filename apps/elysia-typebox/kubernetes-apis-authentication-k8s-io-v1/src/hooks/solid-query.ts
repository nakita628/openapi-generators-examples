import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getApisAuthenticationK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/authentication.k8s.io/v1/'] as const
}

export function getApisAuthenticationK8sIoV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['authentication.k8s.io']['v1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAuthenticationK8sIoV1IndexQueryKey>
  >({
    queryKey: getApisAuthenticationK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['authentication.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisAuthenticationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAuthenticationK8sIoV1IndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['authentication.k8s.io']['v1']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAuthenticationK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApisAuthenticationK8sIoV1SelfsubjectreviewsMutationKey() {
  return ['apis', '/apis/authentication.k8s.io/v1/selfsubjectreviews', 'POST'] as const
}

export function getPostApisAuthenticationK8sIoV1SelfsubjectreviewsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAuthenticationK8sIoV1SelfsubjectreviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['authentication.k8s.io'].v1.selfsubjectreviews.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApisAuthenticationK8sIoV1Selfsubjectreviews<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']>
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
                (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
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
    const mutationDefaults = getPostApisAuthenticationK8sIoV1SelfsubjectreviewsMutationOptions<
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

export function getPostApisAuthenticationK8sIoV1TokenreviewsMutationKey() {
  return ['apis', '/apis/authentication.k8s.io/v1/tokenreviews', 'POST'] as const
}

export function getPostApisAuthenticationK8sIoV1TokenreviewsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAuthenticationK8sIoV1TokenreviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['authentication.k8s.io'].v1.tokenreviews.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApisAuthenticationK8sIoV1Tokenreviews<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']>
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
                (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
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
    const mutationDefaults = getPostApisAuthenticationK8sIoV1TokenreviewsMutationOptions<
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
