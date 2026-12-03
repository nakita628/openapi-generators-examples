import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getApisAuthenticationK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/authentication.k8s.io/v1/'] as const
}

export function getApisAuthenticationK8sIoV1IndexQueryOptions(
  options?: Parameters<(typeof client.apis)['authentication.k8s.io']['v1']['get']>[0],
) {
  return {
    queryKey: getApisAuthenticationK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['authentication.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAuthenticationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAuthenticationK8sIoV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['authentication.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAuthenticationK8sIoV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['authentication.k8s.io'].v1.get({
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

export function usePostApisAuthenticationK8sIoV1Selfsubjectreviews<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']>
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApisAuthenticationK8sIoV1SelfsubjectreviewsMutationOptions<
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

export function usePostApisAuthenticationK8sIoV1Tokenreviews<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']>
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApisAuthenticationK8sIoV1TokenreviewsMutationOptions<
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
